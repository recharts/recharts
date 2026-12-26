import{r as p,R as t}from"./iframe-B1GEy8LO.js";import{L as n}from"./LineChart-DgtczjPI.js";import{R as s}from"./zIndexSlice-DMs_egzU.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C6gg1Om1.js";import{X as d}from"./XAxis-Cr0NE0-I.js";import{Y as y}from"./YAxis-B34_6Dfy.js";import{L as u}from"./Legend-ewBCHfa4.js";import{L as h}from"./Line-DF2bo3yG.js";import{T as g}from"./Tooltip-8pMhsHtB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-GvrVyg8T.js";import"./resolveDefaultProps-BHJYzkYC.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CwJ2V8Lg.js";import"./redux-toolkit.esm-D5zmdqBX.js";import"./index-DG29mQpB.js";import"./index-C-wc5kZe.js";import"./polarAxisSelectors-BXobOe4k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BG9IN9RN.js";import"./index-C1XdGmB1.js";import"./renderedTicksSlice-pc9PGHSK.js";import"./index-DhPJic6S.js";import"./fillDefinitions-BS8yEFRs.js";import"./CartesianChart-lMt2xerB.js";import"./chartDataContext-B5cGRl9E.js";import"./CategoricalChart-CuB5bLZy.js";import"./CartesianAxis-BBZrv-MR.js";import"./tags-1ets24TJ.js";import"./Layer-B_6w2QdE.js";import"./Text-pZEe5Gvt.js";import"./ZIndexLayer-DDDX7Xyh.js";import"./Label-DDIn_x__.js";import"./types-Bf7_w6vB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D0PCVm2V.js";import"./symbol-Bl5Pdrm_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BZQ11izg.js";import"./step-C21CcBBw.js";import"./zoomAnimationRegistry-CvSJ8A2c.js";import"./useAnimationId-BOz-ec0D.js";import"./dataEntryStyles-NX5WLjqA.js";import"./ActivePoints-D4ikAvxB.js";import"./Dot-ClaSiCL7.js";import"./activeStyles-DiZ59SwP.js";import"./ErrorBarContext-B_Wy78u-.js";import"./SetGraphicalItem-DeB2VrGf.js";import"./useIsDotOffScreen-D1VO5dTs.js";import"./ActiveShapeUtils-B2qmIpii.js";import"./useEffectiveDataKey-BlgKINjO.js";import"./Cross-DBw5El0E.js";import"./Rectangle-BqfaFqCD.js";import"./util-Dxo8gN5i.js";import"./Sector-yVECaiXG.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
