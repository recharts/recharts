import{r as p,R as t}from"./iframe-BBMbOc_X.js";import{L as n}from"./LineChart-iYcg1tly.js";import{R as s}from"./zIndexSlice-C-j-ysJz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Cjhal6Kh.js";import{X as d}from"./XAxis-CdrPk8fy.js";import{Y as y}from"./YAxis-dk9GR8n9.js";import{L as u}from"./Legend-uUIb4yv7.js";import{L as h}from"./Line-K7xr-BZ3.js";import{T as g}from"./Tooltip-B5cT-2Tj.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BPH3aO2D.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cc7XTECD.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./viewport-Ciz-inVK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./getTicks-DdQz47DB.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./CartesianAxis-BeTziRrJ.js";import"./tags-1ets24TJ.js";import"./Layer-B2ym0fDq.js";import"./Label-BbpM34ay.js";import"./types-Cn4iB_4h.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BbIA_1kw.js";import"./symbol-GHnEWM3n.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CFL6tDTd.js";import"./step-soJO17g7.js";import"./useAnimationId-ZnFjz7QQ.js";import"./dataEntryStyles-CNdncmw2.js";import"./ActivePoints-CROGgONT.js";import"./Dot-CX-60fUB.js";import"./activeStyles-CuvKckgj.js";import"./ErrorBarContext-GZKJQxyj.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./useIsDotOffScreen-CIxKPGlo.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./useEffectiveDataKey-ByTwycxx.js";import"./Cross-BRCDao09.js";import"./Rectangle-DRr31MY1.js";import"./util-Dxo8gN5i.js";import"./Sector-DNbCt4kk.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
