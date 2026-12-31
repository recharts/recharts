import{r as p,R as t}from"./iframe-DVHNH_9t.js";import{L as n}from"./LineChart-Ci9G5i4_.js";import{R as s}from"./zIndexSlice-DjKaxuLr.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D06aouK5.js";import{X as d}from"./XAxis-CuKxdN_P.js";import{Y as y}from"./YAxis-CZB6yBTj.js";import{L as u}from"./Legend-Bk-d77Cz.js";import{L as h}from"./Line-Bd2AVeqb.js";import{T as g}from"./Tooltip-Da0JgBKm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D5afEVSc.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./axisSelectors-O8bzzVMi.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./viewport-BUUV-fzw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./getTicks-CrM5znhP.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./Layer-lp1fsi48.js";import"./Label-CBF_DNlt.js";import"./types-BJLW_rzL.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CbG53i1p.js";import"./step-1QL6u4wZ.js";import"./useAnimationId-BKXvFxxC.js";import"./dataEntryStyles-BosyEFUi.js";import"./ActivePoints-IipZOLwZ.js";import"./Dot-CsopHNvu.js";import"./activeStyles-B0QJjdw1.js";import"./ErrorBarContext-K_axYbiL.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./useIsDotOffScreen-D7GSXDb6.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./Cross-BpyKM74w.js";import"./Rectangle-CV6ALixS.js";import"./util-Dxo8gN5i.js";import"./Sector-BMS71qOx.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
