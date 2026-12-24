import{R as r}from"./iframe-D7h_Z_ht.js";import{R as c}from"./zIndexSlice-BUAQQWe7.js";import{C as d}from"./ComposedChart-BKeHqjVD.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DMGsT6eg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5YcygvNu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZwfrWqz.js";import"./index-CFyNdwoc.js";import"./index-Cc0w0nkG.js";import"./RechartsWrapper-CyS-IfNI.js";import"./axisSelectors-CjAHlDKA.js";import"./polarAxisSelectors-OaqRT5wJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgAc3wko.js";import"./index-CGfMGVR1.js";import"./renderedTicksSlice-DMY97LEA.js";import"./index-CEyZxilJ.js";import"./fillDefinitions-BuTK_EUu.js";import"./CartesianChart-RMGafVa_.js";import"./chartDataContext-BXrR5q5s.js";import"./CategoricalChart-DIKVAXtb.js";import"./useIsDotOffScreen-7dIOFjZ5.js";import"./dataEntryStyles-NTgeWeh4.js";import"./Label-DiRGns98.js";import"./Text-CfLM8vWI.js";import"./ZIndexLayer-ChB-7KyC.js";import"./Layer-CfCsBtVj.js";import"./ActivePoints-BJR9i3kt.js";import"./Dot-a2WoAui-.js";import"./types-Dr2q8w79.js";import"./Symbols-DmM_6TIV.js";import"./symbol-1ga8E9gZ.js";import"./path-BBMZd4YL.js";import"./activeStyles-DP355ZS2.js";import"./useAnimationId-DPOUMplt.js";import"./SetGraphicalItem-DUUdsTB-.js";import"./ActiveShapeUtils-7b8jK7rB.js";import"./Curve-CEgayIHl.js";import"./step-D98C0ftq.js";import"./useEffectiveDataKey-DrLN8Pz_.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
