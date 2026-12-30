import{R as t}from"./iframe-DZDrvK1Y.js";import{R as p}from"./zIndexSlice-M9ttmtYv.js";import{C as m}from"./ComposedChart-DFT77fG0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CnFydz2I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./RechartsWrapper-sJd4hLh1.js";import"./axisSelectors-DSyEGM1L.js";import"./viewport-B_ptTlOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./once-Cymp7K-m.js";import"./Layer-QzFbAs49.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./Label-DdB4EfG3.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./ActivePoints-BZlDUTis.js";import"./Dot-B781q8Oh.js";import"./types-OF_kbAfo.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./path-BBMZd4YL.js";import"./activeStyles-BPmpmTie.js";import"./useAnimationId-DOo5RkaZ.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./useIsDotOffScreen-DcgD8lsS.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./Curve-3Fw4h0Gh.js";import"./step-87Npeaze.js";import"./useEffectiveDataKey-BUxooJfo.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
