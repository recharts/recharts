import{R as r}from"./iframe-Cl8ahVzh.js";import{R as c}from"./zIndexSlice-wGXXZMhr.js";import{C as d}from"./ComposedChart-Sd6BEIwc.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D_KKjVY0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./RechartsWrapper-DrOP0iCy.js";import"./axisSelectors-BVR3MIK4.js";import"./polarAxisSelectors-D4evIT1j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./getRadiusAndStrokeWidthFromDot-BmMUmE9H.js";import"./Layer-BdKtCQBN.js";import"./dataEntryStyles-DXlfGFQS.js";import"./Label-CWVszOgI.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./ActivePoints--70uDyfw.js";import"./Dot-BIxnMTSP.js";import"./types-Cv2Rthn_.js";import"./activeStyles-DP6MNN7L.js";import"./useAnimationId-kw2uBcLp.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-IxpxssEk.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./Curve-CkNahZfS.js";import"./step-CKCVYll_.js";import"./useEffectiveDataKey-BBlWQMLo.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
