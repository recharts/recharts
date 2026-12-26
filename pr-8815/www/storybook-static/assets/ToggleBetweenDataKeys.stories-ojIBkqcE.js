import{r as p,R as t}from"./iframe-yAMwKFAL.js";import{L as n}from"./LineChart-D_jL8bvu.js";import{R as s}from"./zIndexSlice-0O1khizf.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DB6oYu1A.js";import{X as d}from"./XAxis-C7fIxb3S.js";import{Y as y}from"./YAxis-BySvucSa.js";import{L as u}from"./Legend-QG0BMDNR.js";import{L as h}from"./Line-C-lxh6NG.js";import{T as g}from"./Tooltip-Bv7jedXo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BqBODq4w.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B-ucrrh5.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./polarAxisSelectors-sTuksrXG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./Label-Dvm2sYkh.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BqPByBma.js";import"./step-BvkVbMTb.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./useAnimationId-DkqtBH4C.js";import"./dataEntryStyles-C9gy5_-S.js";import"./ActivePoints-DPErRhL3.js";import"./Dot-FbUbr8hw.js";import"./activeStyles-BK2toEUx.js";import"./ErrorBarContext-BNA2tIdv.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./useIsDotOffScreen-DY5iDyDE.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./Cross-CAuByTZl.js";import"./Rectangle-CiljG891.js";import"./util-Dxo8gN5i.js";import"./Sector-BifrNBUd.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
