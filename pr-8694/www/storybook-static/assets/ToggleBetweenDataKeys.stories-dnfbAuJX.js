import{r as p,R as t}from"./iframe-DYYuZCZS.js";import{L as m}from"./LineChart-BiO7fQXV.js";import{R as s}from"./zIndexSlice-yfvzA1mX.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BtnCvWw0.js";import{X as d}from"./XAxis-P7lX4zRn.js";import{Y as y}from"./YAxis-CJdt2iJv.js";import{L as u}from"./Legend-BFmkbkIN.js";import{L as h}from"./Line-C6upWN2u.js";import{T as g}from"./Tooltip-0LjYE39n.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CDrGCXyh.js";import"./resolveDefaultProps-DJEOKx69.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CHiohvx5.js";import"./redux-toolkit.esm-BD4_334G.js";import"./index-DpTf6a3Q.js";import"./index-B_cZDBpE.js";import"./polarAxisSelectors-D8iXkLGd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-fbfwLtJh.js";import"./index-DkhS0MM0.js";import"./renderedTicksSlice-CA-rjRlz.js";import"./index-fSUBMeYJ.js";import"./fillDefinitions-DEdbRqSS.js";import"./CartesianChart-DHt8BCc9.js";import"./chartDataContext-B2viTni4.js";import"./CategoricalChart-Dp9NOzoJ.js";import"./CartesianAxis-DBy9meN9.js";import"./tags-1ets24TJ.js";import"./Layer-ha00ESEQ.js";import"./Text-C1kVemD1.js";import"./ZIndexLayer-D1gLYWsL.js";import"./Label-BlYmMk0d.js";import"./types-E17i3A0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CsN5wkmr.js";import"./symbol-Dv0xUUqm.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-Bt5L2Lor.js";import"./dataEntryStyles-DalEWlOE.js";import"./Curve-DguIIreP.js";import"./step-BYbQY94L.js";import"./useAnimationId-DkEMw7Ih.js";import"./ActivePoints-CCld44aS.js";import"./Dot-D67rKDuv.js";import"./activeStyles-L24P-zTj.js";import"./ErrorBarContext-D4Bdfn37.js";import"./SetGraphicalItem-Co77mLp5.js";import"./ActiveShapeUtils-geei6-s4.js";import"./useEffectiveDataKey-CoQZ6l1M.js";import"./Cross-B9dzqoc_.js";import"./Rectangle-C9_aGEgF.js";import"./util-Dxo8gN5i.js";import"./Sector-DR7W7Rjs.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
