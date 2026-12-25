import{r as p,R as t}from"./iframe-D0D_iXrS.js";import{L as m}from"./LineChart-BgTRoDeZ.js";import{R as s}from"./zIndexSlice-SMQN55OD.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B0H13CKu.js";import{X as d}from"./XAxis-ByxqVNCr.js";import{Y as y}from"./YAxis-DjzYNgPU.js";import{L as u}from"./Legend-BAcVnioN.js";import{L as h}from"./Line-BHrFpZIR.js";import{T as g}from"./Tooltip-CemnESpo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C9zTm-SW.js";import"./resolveDefaultProps-CKlO2VEc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D5XIpYut.js";import"./redux-toolkit.esm-3ToEqKFE.js";import"./index-DqRTOHdo.js";import"./index-GSxUjyjS.js";import"./polarAxisSelectors-BcoSgbmX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dw1_4_cG.js";import"./index-Ru83-_Ir.js";import"./renderedTicksSlice-zUQq7F1x.js";import"./index-eR-k7jvF.js";import"./fillDefinitions-9B_sE2Tn.js";import"./CartesianChart-Bg4L0j1Z.js";import"./chartDataContext-Cl2_KnRN.js";import"./CategoricalChart-BU6bKDC9.js";import"./CartesianAxis-BwfaX4x2.js";import"./tags-1ets24TJ.js";import"./Layer-BxmFr4ho.js";import"./Text-BVbEtUWW.js";import"./ZIndexLayer-BPFqDWvH.js";import"./Label-B1jlxjMn.js";import"./types-DrDA_eMh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-T_21Eg6I.js";import"./symbol-DaN6_Eu0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-D94j1s81.js";import"./dataEntryStyles-DFMJTKMj.js";import"./Curve-ChCoE1EN.js";import"./step-DvENTGRF.js";import"./useAnimationId-BMtuM1n8.js";import"./ActivePoints-BOte6N28.js";import"./Dot-BhUlBK7R.js";import"./activeStyles-wGF8E_aH.js";import"./ErrorBarContext-Bu4s1o1F.js";import"./SetGraphicalItem-CRCrbdmo.js";import"./ActiveShapeUtils-Dr098AZ2.js";import"./useEffectiveDataKey-2w_7o8wM.js";import"./Cross-LLmrIk66.js";import"./Rectangle-8VO-pwXY.js";import"./util-Dxo8gN5i.js";import"./Sector-zV8weNFt.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
