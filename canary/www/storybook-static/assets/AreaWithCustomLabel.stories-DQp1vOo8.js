import{R as r}from"./iframe-B6H3bphw.js";import{R as c}from"./zIndexSlice-J6Ddc4B9.js";import{C as d}from"./ComposedChart-ZQueJczr.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B4AX3Ddn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./RechartsWrapper-DpkwEj6E.js";import"./axisSelectors-mOZs4BA2.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./getRadiusAndStrokeWidthFromDot-BeOMHC_j.js";import"./Layer-BiZ52Bcs.js";import"./dataEntryStyles-DefNvLNy.js";import"./Label-Dq7RYP-P.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./ActivePoints-B_iBUcLG.js";import"./Dot-B4CN4eaU.js";import"./types-Cm_FJQL_.js";import"./activeStyles-D7MF3caF.js";import"./useAnimationId-BqCcgd1u.js";import"./Symbols-DbJt5h_4.js";import"./symbol-DDbwp39S.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CroY5ty6.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./Curve-PbBjn3nF.js";import"./step-POVQIkmF.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
