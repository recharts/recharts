import{R as t}from"./iframe-BMaSlBqH.js";import{R as p}from"./zIndexSlice-BdJPpV6C.js";import{C as m}from"./ComposedChart-CuwSUnc4.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-B3vgKZlf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cvtg2fCr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-gGxiL5QF.js";import"./index-CGLaPiLS.js";import"./index-BuFYIQOa.js";import"./RechartsWrapper-DZinUeEs.js";import"./axisSelectors-7glOAHh5.js";import"./polarAxisSelectors-DpMj2chk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-k9EFS2Xn.js";import"./index-CRI1b6ef.js";import"./renderedTicksSlice-Fivsf8I7.js";import"./index-BV0zvuB0.js";import"./fillDefinitions-DuJjL5LP.js";import"./CartesianChart-DSByHnr1.js";import"./chartDataContext-BfSwShES.js";import"./CategoricalChart-CAwl6btJ.js";import"./once-Cymp7K-m.js";import"./Layer-DPU6ij2L.js";import"./dataEntryStyles-Ds7DtD-N.js";import"./Label-PRyCiySd.js";import"./Text-BTdnCmSc.js";import"./ZIndexLayer-BUNvczRu.js";import"./ActivePoints-DVydBgTT.js";import"./Dot-CTJjDk8P.js";import"./types-BSkTEAQV.js";import"./Symbols-BtEKL0aV.js";import"./symbol-DxJVzLq_.js";import"./path-BBMZd4YL.js";import"./activeStyles-hAU8Qw_o.js";import"./useAnimationId-BNeCv6Sp.js";import"./SetGraphicalItem-CKRZG9fB.js";import"./useIsDotOffScreen-C-41E0pb.js";import"./zoomAnimationRegistry-1rAjWHZq.js";import"./ActiveShapeUtils-D4ArpX6b.js";import"./Curve-B-dDPssG.js";import"./step-DSstawU8.js";import"./useEffectiveDataKey-DQ9vzGsM.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
