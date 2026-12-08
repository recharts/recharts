import{R as t}from"./iframe-CdZ8CV-1.js";import{x as a}from"./RechartsWrapper-aIYCwNIW.js";import{R as p}from"./zIndexSlice-CmU-HCBm.js";import{C as n}from"./ComposedChart-D6_4G1sV.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BribrwLl.js";import{X as l}from"./XAxis-CMAQFSQP.js";import{Y as h}from"./YAxis-DELNaYCY.js";import{L as c}from"./Legend-Cz1q-ssJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./axisSelectors-DTOzoqSU.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DvoF5pG8.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./getRadiusAndStrokeWidthFromDot-D73o34m8.js";import"./Layer-DQqaVzQd.js";import"./Curve-BO7MhYVv.js";import"./types-DF7mwfYe.js";import"./step-DvUvfffo.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./useAnimationId-DcLOdUvl.js";import"./dataEntryStyles-B0PEN8yC.js";import"./Label-DmODux2E.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./ActivePoints-BSRua6vz.js";import"./Dot-Cchmzqu5.js";import"./activeStyles-izdLFOTW.js";import"./Symbols-CkXvxekU.js";import"./symbol-Bts4F2in.js";import"./ErrorBarContext-Bw0V28-i.js";import"./SetGraphicalItem-B2fCsXus.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./useEffectiveDataKey-C5e5Tmid.js";import"./CartesianAxis-BseI0RSa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-B5BiFT12.js";import"./uniqBy-x0sbMDWy.js";import"./iteratee-SSAnV2oG.js";import"./isArguments-D1a28D0b.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
