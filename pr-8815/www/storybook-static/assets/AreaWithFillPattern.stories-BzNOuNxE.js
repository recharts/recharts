import{R as t}from"./iframe-B5wG1DGO.js";import{R as p}from"./zIndexSlice-BM200zDc.js";import{C as m}from"./ComposedChart-BUOSs-hr.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-_80_k1MK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./RechartsWrapper-CL9iIAay.js";import"./axisSelectors-CKO7CUbO.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./once-Cymp7K-m.js";import"./Layer-BPxUxepr.js";import"./dataEntryStyles-DO9xqNSu.js";import"./Label-CaNWQqC0.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./ActivePoints-Dro5yJcA.js";import"./Dot-CqUJJDaz.js";import"./types-6k351zsd.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./path-BBMZd4YL.js";import"./activeStyles-CyAFJtGg.js";import"./useAnimationId-CAkIchYa.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./useIsDotOffScreen-9fbH7tCR.js";import"./zoomAnimationRegistry-CHBHgBrD.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./Curve-CR_t1Vdr.js";import"./step-DuTFZaa4.js";import"./useEffectiveDataKey-DGa-17PP.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
