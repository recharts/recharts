import{R as r}from"./iframe-BkK7VNFN.js";import{R as c}from"./zIndexSlice-wOt-9KH5.js";import{C as d}from"./ComposedChart-LeChIPOF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-F-TcjQVE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-AOnWlzkJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B0x_rJPO.js";import"./index-DIfSAXy0.js";import"./index-jNoJMVKX.js";import"./RechartsWrapper-CZYzHFUz.js";import"./axisSelectors-DJLlQ3FW.js";import"./polarAxisSelectors-D1VH0RZE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAZi-9kt.js";import"./index-DvFPSxck.js";import"./renderedTicksSlice-NeOQSCEn.js";import"./index-CS6ip2Ny.js";import"./fillDefinitions-pJ-Gmw4e.js";import"./CartesianChart-CClQ8-TR.js";import"./chartDataContext-Dtzd9Y17.js";import"./CategoricalChart-Cej6qlPe.js";import"./getRadiusAndStrokeWidthFromDot-Cn4Hxo5X.js";import"./Layer-BK9u--09.js";import"./dataEntryStyles-iew-NvQs.js";import"./Label-CBMUmlFh.js";import"./Text-DJffn9Uq.js";import"./ZIndexLayer-L9Bi0d3R.js";import"./ActivePoints-BYexD8oK.js";import"./Dot-AGQt8pR6.js";import"./types-7XEwbhwH.js";import"./activeStyles-DGj9PKED.js";import"./useAnimationId-D4lxWMk0.js";import"./Symbols-C7pndFSW.js";import"./symbol-IsN-pySj.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Qigq_cxU.js";import"./ActiveShapeUtils--S4L1_8Y.js";import"./Curve-xZC4wx5e.js";import"./step-n5zcHrU_.js";import"./useEffectiveDataKey-C-WlaCmj.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
