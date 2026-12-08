import{R as t}from"./iframe-CdZ8CV-1.js";import{R as p}from"./zIndexSlice-CmU-HCBm.js";import{C as m}from"./ComposedChart-D6_4G1sV.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BDVsp6Aw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./RechartsWrapper-aIYCwNIW.js";import"./axisSelectors-DTOzoqSU.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DvoF5pG8.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./getRadiusAndStrokeWidthFromDot-D73o34m8.js";import"./Layer-DQqaVzQd.js";import"./dataEntryStyles-B0PEN8yC.js";import"./Label-DmODux2E.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./ActivePoints-BSRua6vz.js";import"./Dot-Cchmzqu5.js";import"./types-DF7mwfYe.js";import"./activeStyles-izdLFOTW.js";import"./useAnimationId-DcLOdUvl.js";import"./Symbols-CkXvxekU.js";import"./symbol-Bts4F2in.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B2fCsXus.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./Curve-BO7MhYVv.js";import"./step-DvUvfffo.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./useEffectiveDataKey-C5e5Tmid.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
