import{R as r}from"./iframe-AN9rxDAo.js";import{R as c}from"./zIndexSlice-Df8gEcpn.js";import{C as d}from"./ComposedChart-DqP6i45K.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DCIk3Ew3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQcrAVdH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CeYjFd7c.js";import"./index-Cfub4SVQ.js";import"./index-CiNNA308.js";import"./RechartsWrapper-Bv7PL4_f.js";import"./axisSelectors-B85p7f-a.js";import"./polarAxisSelectors-Ba010Waw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BgIEoHiD.js";import"./index-DIirTIe_.js";import"./renderedTicksSlice-CrA7a7SB.js";import"./index-wIAWX7EZ.js";import"./fillDefinitions-DNSief44.js";import"./CartesianChart-SHV32fB1.js";import"./chartDataContext-fS8B1f_A.js";import"./CategoricalChart-BjE3j6Nz.js";import"./once-Cymp7K-m.js";import"./Layer-D3asOj1o.js";import"./dataEntryStyles-BOHueQz5.js";import"./Label-BM2nLRZK.js";import"./Text-CnH7mPJ6.js";import"./ZIndexLayer-Co_tqLnJ.js";import"./ActivePoints-Bt81d37c.js";import"./Dot-DbVV0YOE.js";import"./types-BdLRymEZ.js";import"./Symbols-BUcVVSkT.js";import"./symbol-B0y3Cz6M.js";import"./path-BBMZd4YL.js";import"./activeStyles-uCKXEs8_.js";import"./useAnimationId-orR8lJXI.js";import"./SetGraphicalItem-BDs3ejXG.js";import"./useIsDotOffScreen-ChLGV0Eo.js";import"./ActiveShapeUtils-CFB3xa9y.js";import"./Curve-CXG2M_eM.js";import"./step-BATXYkju.js";import"./useEffectiveDataKey-X0EIuRHa.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
