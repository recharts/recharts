import{R as r}from"./iframe-CRcOPndz.js";import{R as c}from"./zIndexSlice-E-NBtWRb.js";import{C as d}from"./ComposedChart-Bh1tKAZP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CsSVVH1E.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiALNuAM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cz8fGDm0.js";import"./index-ynIGpIVr.js";import"./index-B6Is_bap.js";import"./RechartsWrapper-Cs9HoAt_.js";import"./axisSelectors-Cdumai8d.js";import"./polarAxisSelectors-Ds_-SnIZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DVicNxsl.js";import"./index-D6JbMjpb.js";import"./renderedTicksSlice-ClxUjj1q.js";import"./index-DckI20Gt.js";import"./fillDefinitions-BoOg7abR.js";import"./CartesianChart-BU9PZ8gK.js";import"./chartDataContext-CkgdWxLy.js";import"./CategoricalChart-CqCoIvYa.js";import"./getRadiusAndStrokeWidthFromDot-DQ0xMcUd.js";import"./Layer-z1eH24_r.js";import"./dataEntryStyles-CL-kIqqf.js";import"./Label-Bgob1Obc.js";import"./Text-CI_IsRtu.js";import"./ZIndexLayer-DzHyeAlv.js";import"./ActivePoints-B7YpUsQW.js";import"./Dot-Dxb7HHde.js";import"./types-DFkFDlHZ.js";import"./activeStyles-DTcfMcOX.js";import"./useAnimationId-mJKbDU_l.js";import"./Symbols-BXENQ6zr.js";import"./symbol-DY4ENszU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BGNdcXkB.js";import"./ActiveShapeUtils-uwWTF8k5.js";import"./Curve-BibLWTYT.js";import"./step-CVD9dObu.js";import"./useEffectiveDataKey-YfX4cK1J.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
