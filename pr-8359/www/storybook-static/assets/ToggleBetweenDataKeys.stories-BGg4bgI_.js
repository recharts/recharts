import{r as p,R as t}from"./iframe-CLjAZ6fH.js";import{L as n}from"./LineChart-B-u9FFCV.js";import{R as s}from"./zIndexSlice-B-zcw-yW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-GkjniEMT.js";import{X as d}from"./XAxis-CNnnXxqK.js";import{Y as y}from"./YAxis-DfgAQ81-.js";import{L as u}from"./Legend-C2GvWYgF.js";import{L as h}from"./Line-BRzvjsfg.js";import{T as g}from"./Tooltip-CaKlK0rE.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-NkDS8Mka.js";import"./resolveDefaultProps-hyEQfTmj.js";import"./get-CjriyByo.js";import"./axisSelectors-BJBbgfhX.js";import"./redux-toolkit.esm-BosKScP1.js";import"./index-DCTUDJjN.js";import"./index-CmVLc0xa.js";import"./polarAxisSelectors-BynoOCEv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7VNDEr8m.js";import"./index-CPw6Kwlx.js";import"./index-fvB9LblF.js";import"./renderedTicksSlice-De7GeHhd.js";import"./index-D93lACj_.js";import"./fillDefinitions-bpMWBWY7.js";import"./CartesianChart-DibSnEr6.js";import"./chartDataContext-qTZNIBBw.js";import"./CategoricalChart-PAt1mIbO.js";import"./CartesianAxis-BjxDgoLD.js";import"./Layer-D0CvW4KL.js";import"./Text-CDSRSkDO.js";import"./ZIndexLayer-DYI47zkC.js";import"./Label-Db8dbtGw.js";import"./types-CIDMengU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-DfORiZT4.js";import"./symbol-II3iVwhD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C17mk9q7.js";import"./uniqBy-BLFRmsxj.js";import"./iteratee-Bg96C2dz.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CceofLrq.js";import"./Curve-DWiklkpe.js";import"./step-DzfZol4s.js";import"./useZoomAwareAnimation-8kyr0O32.js";import"./dataEntryStyles-Czizh1w9.js";import"./ActivePoints-BBLP7XxD.js";import"./Dot-DMM8Ysk3.js";import"./activeStyles-C2VhuItL.js";import"./useAnimationId-BOcO0Pyf.js";import"./ErrorBarContext-rVmjQkE-.js";import"./SetGraphicalItem-BEAL6MxF.js";import"./ActiveShapeUtils-DUWlkVg2.js";import"./useEffectiveDataKey-OAxZIkT1.js";import"./Cross-DcnE_Xwy.js";import"./Rectangle-CD-SJwdJ.js";import"./util-Dxo8gN5i.js";import"./Sector-b-j2J4ct.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
