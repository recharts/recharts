import{r as p,R as t}from"./iframe-TePIxSql.js";import{L as n}from"./LineChart-a4D-G2Dy.js";import{R as s}from"./zIndexSlice-mXjMd11W.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bud5YCYE.js";import{X as d}from"./XAxis-BSDS5UU6.js";import{Y as y}from"./YAxis-DFLkgane.js";import{L as u}from"./Legend-D_-8s3NX.js";import{L as h}from"./Line-C1fHQa1J.js";import{T as g}from"./Tooltip-CvpEgpRT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CHCTk-FV.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bl1Uvdyp.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./viewport-CoUNEuAt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./getTicks-CNisimwa.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./Layer-BmT2zrpG.js";import"./Label-Cwa8APwi.js";import"./types-Bx3wykIu.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DNt5XYHW.js";import"./step-Cz87JRMM.js";import"./useAnimationId-DFCTbVkA.js";import"./dataEntryStyles-BCnlLyFm.js";import"./ActivePoints-CNA0QD3r.js";import"./Dot-DnTwrhSy.js";import"./activeStyles-BGV4sqyK.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./useIsDotOffScreen-C8hfFLGO.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./useEffectiveDataKey-CFL4MbsO.js";import"./Cross-CDqHA92S.js";import"./Rectangle-jj8Ge-F5.js";import"./util-Dxo8gN5i.js";import"./Sector-CXyzowrf.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
