import{R as r}from"./iframe-BKbzpc9F.js";import{R as c}from"./zIndexSlice-whSzxLuy.js";import{C as d}from"./ComposedChart-BQdhAsyL.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CGeVkix_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./RechartsWrapper-DmdrEyUY.js";import"./axisSelectors-zXyD4Hry.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./useIsDotOffScreen-BLTyt6hI.js";import"./dataEntryStyles-_T3_AIMW.js";import"./Label-CwqB9uS2.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./Layer-LqrRcF8c.js";import"./ActivePoints-Bart4qM-.js";import"./Dot-D7OTV4T4.js";import"./types-CQGbymIq.js";import"./Symbols-DQrXZ8Fe.js";import"./symbol-DTxJ33kn.js";import"./path-BBMZd4YL.js";import"./activeStyles-C6w9r86G.js";import"./useAnimationId-CBalTV-K.js";import"./SetGraphicalItem-D6m8XRnx.js";import"./ActiveShapeUtils-CybG6HPt.js";import"./Curve-Di9sGgU7.js";import"./step-Crp2aZw5.js";import"./useEffectiveDataKey-bGrkve_B.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
