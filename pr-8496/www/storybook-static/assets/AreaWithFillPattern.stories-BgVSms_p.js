import{R as t}from"./iframe-DMakdxM6.js";import{R as p}from"./zIndexSlice-DeJ7FYpI.js";import{C as m}from"./ComposedChart-CQO4yAki.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Bpwdn5od.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./axisSelectors-WENo5QRp.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BtrbAHDc.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./getRadiusAndStrokeWidthFromDot-CB5UzGXw.js";import"./Layer-BJWww1dk.js";import"./dataEntryStyles-CEhvDXDn.js";import"./Label-ClCST0FP.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./ActivePoints-B5uaTGMk.js";import"./Dot-B4UYRBmx.js";import"./types-CgcVjWWX.js";import"./activeStyles-Dxlfootc.js";import"./useAnimationId-b11mOlDh.js";import"./Symbols-DZt94rYS.js";import"./symbol-vAuKqaSP.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./Curve-CVhUD5lD.js";import"./step-BrS8ovYF.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./useEffectiveDataKey-ChzkFvqQ.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
