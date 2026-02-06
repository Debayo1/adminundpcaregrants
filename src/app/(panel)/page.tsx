"use client";
import { SearchIcon } from "@/icons/search-icon";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import { useMemo, useState } from "react";

export default function Home() {
  const [searchValue, setSearchValue] = useState("");
  //
  const { data: applications, isLoading } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      const res = await axios.get(`/api/get-grants`, {
        headers: { "Cache-Control": "no-cache" },
      });
      return res.data;
    },
    select: (data) => data?.data,
  });

  //
  const data = useMemo(() => {
    if (!searchValue) return applications;
    return applications?.filter((app: any) => {
      return (
        app.firstName.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.lastName.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.email.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.phoneNumber.includes(searchValue)
      );
    });
  }, [applications, searchValue]);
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
      <div className="grid grid-cols-1 997:grid-cols-2 gap-5">
        {applications &&
          data?.map((item: any) => {
            const isOldImgOne = item?.imageOne?.startsWith("data:");
            const isOldImgTwo = item?.imageTwo?.startsWith("data:");
            // const isLatestOne = item?.imageOne?.startsWith("https://");
            const isLatestOne = item?.imageOne?.startsWith("https");
            // const isLatestTwo = item?.imageTwo?.startsWith("https://");
            const isLatestTwo = item?.imageTwo?.startsWith("https");
            return (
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
                  <h1 className="font-medium text-left">Middle Name:</h1>
                  <p className="text-black/45 text-right">{item.middleName}</p>
                </div>
                {/*  */}
                {/*  */}
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Account Type:</h1>
                  <p className="text-black/45 text-right">{item.accountType}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">City:</h1>
                  <p className="text-black/45 text-right">{item.city}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Home State:</h1>
                  <p className="text-black/45 text-right">{item.state}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Country:</h1>
                  <p className="text-black/45 text-right">{item.country}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Birth City & State:</h1>
                  <p className="text-black/45 text-right">{item.homeCity}</p>
                </div>
                {/*  */}
                {/*  */}
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Email:</h1>
                  <p className="text-black/45 text-right">{item.email}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Grant Amount:</h1>
                  <p className="text-black/45 text-right">{item.grantAmount}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Grant Type:</h1>
                  <p className="text-black/45 text-right">{item.grantType}</p>
                </div>
                {/*  */}
                {/*  */}
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Phone Number:</h1>
                  <p className="text-black/45 text-right">{item.phoneNumber}</p>
                </div>
                {/*  */}
                {/*  */}
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Street Address:</h1>
                  <p className="text-black/45 text-right">
                    {item.streetAddress}
                  </p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Tax Return:</h1>
                  <p className="text-black/45 text-right">{item.taxReturn}</p>
                </div>
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Zip Code:</h1>
                  <p className="text-black/45 text-right">{item.zipCode}</p>
                </div>
                {/*  */}
                {/*  */}
                {/*  */}
                {/*  */}
                {/*  */}
                {/*  */}
                {/*  */}
                <div className="flex justify-between items-center">
                  <h1 className="font-medium text-left">Receive Type:</h1>
                  <p className="text-black/45 text-right">{item.receiveType}</p>
                </div>
                {/*  */}
                {item.receiveType !== "Direct Deposit" && (
                  <>
                    <div className="flex justify-between items-center">
                      <h1 className="font-medium text-left">Grant City:</h1>
                      <p className="text-black/45 text-right">{item.grantCity}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-medium text-left">Grant Zip Code:</h1>
                      <p className="text-black/45 text-right">{item.grantZipCode}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-medium text-left">Grant State:</h1>
                      <p className="text-black/45 text-right">{item.grantState}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-medium text-left">Grant Country:</h1>
                      <p className="text-black/45 text-right">{item.grantCountry}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-medium text-left">Grant Phone:</h1>
                      <p className="text-black/45 text-right">{item.grantPhoneNumber}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <h1 className="font-medium text-left">Grant Mail Address:</h1>
                      <p className="text-black/45 text-right">{item.grantMailAddress}</p>
                    </div>
                  </>
                )}
                {/*  */}
                {/*  */}
                {/*  */}
              </div>
            );
          })}
      </div>
    </div>
  );
}
