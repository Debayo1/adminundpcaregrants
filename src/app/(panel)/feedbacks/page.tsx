"use client";
import { SearchIcon } from "@/icons/search-icon";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useMemo, useState } from "react";

const FeedbacksPage = () => {
  const [searchValue, setSearchValue] = useState("");
  //
  const { data: feedbacks, isLoading } = useQuery({
    queryKey: ["feedbacks"],
    queryFn: async () => {
      const res = await axios.get(`/api/get-feedbacks`, {
        headers: { "Cache-Control": "no-cache" },
      });
      return res.data;
    },
    select: (data) => data?.data,
    //make sttale time to be 30secs
    staleTime: 30000, //30secs
  });

  //
  const data = useMemo(() => {
    if (!searchValue) return feedbacks;
    return feedbacks?.filter((app: any) => {
      return (
        app.firstName.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.lastName.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.email.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.phoneNumber.toString().includes(searchValue)
      );
    });
  }, [feedbacks, searchValue]);

  //
  return (
    <div className="w-full">
      <div className="flex justify-between items-center w-[90%] md:w-[50%] !ml-auto mb-8 border py-2 px-2 rounded-md">
        <input
          className="w-full outline-none"
          type="text"
          placeholder="Search ..."
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <SearchIcon />
      </div>
      {/*  */}
      <div className="grid grid-cols-1 997:grid-cols-2 gap-5">
        {isLoading && (
          <div>
            <p>Getting applications...</p>
            <div className="flex flex-col gap-2">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="h-[50px] w-full bg-primary-100/25 animate-pulse rounded-md"
                ></div>
              ))}
            </div>
          </div>
        )}
        {feedbacks &&
          data?.map((item: any) => (
            <div
              className="flex flex-col gap-4 border p-5 rounded-md"
              key={item._id}
            >
              <div className="flex justify-between items-center">
                <h1 className="font-medium text-left">First Name:</h1>
                <p className="text-black/45 text-right">{item.firstName}</p>
              </div>
              {/*  */}
              <div className="flex justify-between items-center">
                <h1 className="font-medium text-left">Last Name:</h1>
                <p className="text-black/45 text-right">{item.lastName}</p>
              </div>
              {/*  */}
              <div className="flex justify-between items-center">
                <h1 className="font-medium text-left">Email:</h1>
                <p className="text-black/45 text-right">{item.email}</p>
              </div>
              {/*  */}
              <div className="flex justify-between items-center">
                <h1 className="font-medium text-left">Message:</h1>
                <p className="text-black/45 text-right">{item.message}</p>
              </div>
              {/*  */}
              <div className="flex justify-between items-start">
                <h1 className="font-medium text-left">Reasons:</h1>
                <ul className="list-disc">
                  {item?.reasons?.map((reason: any, index: number) => (
                    <p key={index} className="text-black/50 text-right">
                      {reason}
                    </p>
                  ))}
                </ul>
              </div>
              {/*  */}
            </div>
          ))}
      </div>
    </div>
  );
};

export default FeedbacksPage;
