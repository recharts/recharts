import{r as p,R as t}from"./iframe-pw1FC4AW.js";import{L as m}from"./LineChart-FT_Fkg7m.js";import{R as s}from"./zIndexSlice-iAouLKh8.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bnfagerd.js";import{X as d}from"./XAxis-C47YMdzH.js";import{Y as y}from"./YAxis-BhMVQFTj.js";import{L as u}from"./Legend-BGfr4gfI.js";import{L as h}from"./Line-BWjYNLwe.js";import{T as g}from"./Tooltip-DaoNSV2G.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DXvCsTCA.js";import"./resolveDefaultProps-D83-ev0V.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DNfBD5-_.js";import"./redux-toolkit.esm-CvVIelmo.js";import"./index-B-UuDP3s.js";import"./index-BDzaDQ2v.js";import"./polarAxisSelectors-9nfBHfNI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-wR-m90Nl.js";import"./index-DirF9xsC.js";import"./renderedTicksSlice-BId3UrBn.js";import"./index-BhjOxBE8.js";import"./fillDefinitions-C1zvqsVP.js";import"./CartesianChart-7BllOkG7.js";import"./chartDataContext-fimPRh_C.js";import"./CategoricalChart-CjiVRipi.js";import"./CartesianAxis-COJWtDPl.js";import"./tags-1ets24TJ.js";import"./Layer-okuTi_Y_.js";import"./Text-DuGs21c0.js";import"./ZIndexLayer-D8k3nAZu.js";import"./Label-CA2xSrLT.js";import"./types-CfIWvhfq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D72G9oet.js";import"./symbol-dKLWsprx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-BrIjeC6x.js";import"./dataEntryStyles-BEqJ4T0U.js";import"./Curve-DTKUWXHj.js";import"./step-DlldXyjQ.js";import"./useAnimationId-DvTKiKYc.js";import"./ActivePoints-BRFSN3qA.js";import"./Dot-pX4039-K.js";import"./activeStyles-7Vv16Agk.js";import"./ErrorBarContext-Bmu0QTgC.js";import"./SetGraphicalItem-BYc-T66b.js";import"./ActiveShapeUtils-CydntjuP.js";import"./useEffectiveDataKey-D2K9xkrF.js";import"./Cross-BsMow41M.js";import"./Rectangle-DZt1K44S.js";import"./util-Dxo8gN5i.js";import"./Sector-CTPdBi4H.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
