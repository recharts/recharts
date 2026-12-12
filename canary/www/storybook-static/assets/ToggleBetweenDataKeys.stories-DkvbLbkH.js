import{r as p,R as t}from"./iframe-VuE8PTxv.js";import{L as m}from"./LineChart-DtuxlyKx.js";import{R as s}from"./zIndexSlice-CcAx_CG2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DlbksOPA.js";import{X as d}from"./XAxis-BjPArd9Z.js";import{Y as y}from"./YAxis-ClCtJiBx.js";import{L as u}from"./Legend-C3eOncbx.js";import{L as h}from"./Line-CDpQuni6.js";import{T as g}from"./Tooltip-FmJfo92S.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6l1ngMW.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CfyGzjgE.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./CartesianAxis-T239jAvh.js";import"./tags-1ets24TJ.js";import"./Layer-CewIE0jt.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./Label-CHRzII4X.js";import"./types-CPvQ9oYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BfWhd83n.js";import"./symbol-Da8oCdry.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-v6mtIxAa.js";import"./Curve-DHEcBeoB.js";import"./step-C187Epdu.js";import"./useAnimationId-92hFpGkc.js";import"./dataEntryStyles-BH9jFh2c.js";import"./ActivePoints-shYCu0rI.js";import"./Dot-B-5Q68Wh.js";import"./activeStyles-Bh0UHTrQ.js";import"./ErrorBarContext-BMQf8ZfM.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./useEffectiveDataKey-DBEZLmpn.js";import"./Cross-zOGkXilu.js";import"./Rectangle-V-vNC-Fg.js";import"./util-Dxo8gN5i.js";import"./Sector-CUlWqSbv.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
