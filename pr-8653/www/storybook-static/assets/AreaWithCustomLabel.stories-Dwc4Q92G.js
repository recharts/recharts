import{R as r}from"./iframe-Csh2hebI.js";import{R as c}from"./zIndexSlice-i3BjWj5T.js";import{C as d}from"./ComposedChart-CbfisODn.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-T7ROTwFv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYG2R4-X.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B4jwP1ga.js";import"./index-DBFhoFHU.js";import"./index-jtJa743l.js";import"./RechartsWrapper-BBKTThCI.js";import"./axisSelectors-C39xnWX_.js";import"./polarAxisSelectors-B40bPghv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D74CJEtD.js";import"./index-BY_L_qiX.js";import"./renderedTicksSlice-B87m21uZ.js";import"./index-CSqi8GqJ.js";import"./fillDefinitions-DfrF0cfB.js";import"./CartesianChart-BdoL9iSo.js";import"./chartDataContext-D1_wqnL2.js";import"./CategoricalChart-C4_Oi4s6.js";import"./getMaxDotSize-Bocp9-RT.js";import"./dataEntryStyles-5QZITI0V.js";import"./Label-BsRiHCho.js";import"./Text-CMl7MdJ2.js";import"./ZIndexLayer-Blp17-dS.js";import"./Layer-CXBW94ue.js";import"./ActivePoints-9mibFM7-.js";import"./Dot-Cxc8Zo_S.js";import"./types-DJ0JcTQ6.js";import"./Symbols-C4E3cPOA.js";import"./symbol-BRyXCczP.js";import"./path-BBMZd4YL.js";import"./activeStyles-Bq4_vqIS.js";import"./useAnimationId-D8nxJkPr.js";import"./SetGraphicalItem-S7riCo3r.js";import"./ActiveShapeUtils-D9bzYGSg.js";import"./Curve-AGEqhxKL.js";import"./step-DV-2mSQ4.js";import"./useEffectiveDataKey-veSpOnD7.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
