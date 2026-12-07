import{R as t}from"./iframe-DrO2pF4n.js";import{R as p}from"./zIndexSlice-CYlY3U4L.js";import{C as m}from"./ComposedChart-Gbp0U4hE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-By74wXq7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./RechartsWrapper-DGHoGGQg.js";import"./axisSelectors-Bbh3fchb.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-8NXWakTb.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./getRadiusAndStrokeWidthFromDot-DtZaD4hd.js";import"./Layer-B1l1D3gS.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./Label-CKWQY3K7.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./ActivePoints-D9qsQiX9.js";import"./Dot-B6PpH71b.js";import"./types-CKGS4QeT.js";import"./activeStyles-Vax7Shxi.js";import"./useAnimationId-CKle67R0.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-XZgGPbik.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./Curve-B9ZWYha6.js";import"./step-Djkv9LuB.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./useEffectiveDataKey-6LaKyej8.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
