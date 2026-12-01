import{r as p,R as t}from"./iframe-u1xCTAW2.js";import{L as n}from"./LineChart-CY-dHq__.js";import{R as s}from"./zIndexSlice-BuBApvkl.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CIVhWZM1.js";import{X as d}from"./XAxis-DtuVrTc_.js";import{Y as y}from"./YAxis-DONpnTyB.js";import{L as u}from"./Legend-DdVHOK-k.js";import{L as h}from"./Line-DSPBC2pl.js";import{T as g}from"./Tooltip-BEgY-Ukp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DwrQi-1d.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./axisSelectors-Bp7MKrku.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./CartesianAxis-Mj97baEt.js";import"./Layer-CaQKJFkG.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./Label-CxV6AjGt.js";import"./types-CUKKA6L7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DwxYRAl6.js";import"./uniqBy-C7tCd9PP.js";import"./iteratee-QhEAgeIw.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Do0we-vZ.js";import"./Curve-B8qUWD5P.js";import"./step-DWKfUSYT.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./dataEntryStyles-WstE-dSO.js";import"./ActivePoints-DIy9IpG7.js";import"./Dot-0eUAQZVH.js";import"./activeStyles-in0opgbm.js";import"./useAnimationId-BTQzrLH6.js";import"./ErrorBarContext-Cy665MFW.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./Cross-SHrk9NEn.js";import"./Rectangle-B00gqT_C.js";import"./util-Dxo8gN5i.js";import"./Sector-DPliRjoe.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
