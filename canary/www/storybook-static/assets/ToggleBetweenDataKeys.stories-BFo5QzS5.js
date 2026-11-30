import{r as p,R as t}from"./iframe-BwShuw20.js";import{L as n}from"./LineChart-Cb5KVsRq.js";import{R as s}from"./zIndexSlice-BIYFiB11.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CKZSiMjn.js";import{X as d}from"./XAxis-zWnc6Vqf.js";import{Y as y}from"./YAxis-BvuAkcAv.js";import{L as u}from"./Legend-BmiZpl8N.js";import{L as h}from"./Line-Czkq689C.js";import{T as g}from"./Tooltip-Dsfn-zMa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-De91PBa7.js";import"./resolveDefaultProps-Cm6dCf_d.js";import"./get-CjriyByo.js";import"./axisSelectors-CTzdDjJP.js";import"./redux-toolkit.esm-CT1E7Gjm.js";import"./index-C3o_lukT.js";import"./index-BvRixKHy.js";import"./polarAxisSelectors-DmGthGiF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BF8-0AZn.js";import"./index-CKS_tTX8.js";import"./index-DIbCPd2d.js";import"./renderedTicksSlice-BAqwjAN7.js";import"./index-CTV7WVM-.js";import"./fillDefinitions-Dzzh0JlE.js";import"./CartesianChart-No_w-Dj3.js";import"./chartDataContext-CHzdxGy7.js";import"./CategoricalChart-D6aI9DHt.js";import"./CartesianAxis-DTIcoepO.js";import"./Layer-Fe7oNeRj.js";import"./Text-D1RjNneD.js";import"./ZIndexLayer-v3tQm00q.js";import"./Label-Cq6qNYYz.js";import"./types-Dap9mHlR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-BBhsO_aU.js";import"./symbol-XftDno71.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CWlwwxRP.js";import"./uniqBy-jy32M42H.js";import"./iteratee-D8lpTG2i.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BJC_0rev.js";import"./Curve-DJoSeQx-.js";import"./step-BA-a8aX3.js";import"./dataEntryStyles-B-cDaBOv.js";import"./ActivePoints-Brr0LXnn.js";import"./Dot-zv4uP2VO.js";import"./activeStyles-Uo921qYA.js";import"./useAnimationId-B_KTNZ4P.js";import"./ErrorBarContext-K5qwuqtL.js";import"./SetGraphicalItem-CWN0qG-m.js";import"./ActiveShapeUtils-LV-vO659.js";import"./useEffectiveDataKey-PrpSV3WP.js";import"./Cross-5Npxn7Pq.js";import"./Rectangle-CzFA25s5.js";import"./util-Dxo8gN5i.js";import"./Sector-5kf4DKmA.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
