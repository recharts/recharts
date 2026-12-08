import{R as t}from"./iframe-n0R-qo-k.js";import{R as p}from"./zIndexSlice-DpQccXB6.js";import{C as m}from"./ComposedChart-C-SHYm07.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Dgls3n--.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./RechartsWrapper-BhpwyTwf.js";import"./axisSelectors-Bue7I1_Q.js";import"./polarAxisSelectors-0QLi92rR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DQYEoo1I.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./Layer-BVRvFnRe.js";import"./dataEntryStyles-B2F577YS.js";import"./Label-BEkyf6a2.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./types-C0Qdcf98.js";import"./activeStyles-DRXeQ7Ns.js";import"./useAnimationId-B4Tn4_vD.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./Curve-D5BiVvLl.js";import"./step-C2f_oTK1.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./useEffectiveDataKey-OLYrfqyN.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
