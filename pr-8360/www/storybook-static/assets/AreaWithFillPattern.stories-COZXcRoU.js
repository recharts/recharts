import{R as t}from"./iframe-YO__gFVG.js";import{R as p}from"./zIndexSlice-Cf9o9RAU.js";import{C as m}from"./ComposedChart-BCg6gsNZ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-jjpOdVdb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClaMuBpj.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bvw5gtqz.js";import"./index-DD0anKWK.js";import"./index-TwnMK0gz.js";import"./RechartsWrapper-DUYR-BE2.js";import"./axisSelectors-Cc8JJNDw.js";import"./polarAxisSelectors-C-Q1yNoD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D_xLVi33.js";import"./index-BzyuUfxA.js";import"./index-BlnV6Iw4.js";import"./renderedTicksSlice-DEevquxd.js";import"./index-BnvLAkiZ.js";import"./fillDefinitions-CTfJjxO_.js";import"./CartesianChart-BGnhN9MA.js";import"./chartDataContext-D66cWnFo.js";import"./CategoricalChart-MFZ5Dl1v.js";import"./getRadiusAndStrokeWidthFromDot-W0S5wHqz.js";import"./Layer-Dk1VAaha.js";import"./dataEntryStyles-BIG_wKsG.js";import"./Label-DplVvtsd.js";import"./Text-BD2HJFbk.js";import"./ZIndexLayer-BdYpuVK7.js";import"./ActivePoints-1YkbvJOl.js";import"./Dot-C1C3rgwZ.js";import"./types-uFHLFRBi.js";import"./activeStyles-BaMV93K9.js";import"./useAnimationId-CpHsVcYn.js";import"./Symbols-BwidfYja.js";import"./symbol-DB6vk-1F.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-E9ZmCwq_.js";import"./ActiveShapeUtils-O8tfyViN.js";import"./Curve-BZXDVOsg.js";import"./step-B9RlbKJ5.js";import"./useEffectiveDataKey-DHKbT2hg.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
