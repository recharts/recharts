import{r as p,R as t}from"./iframe-CuNSiuYt.js";import{L as n}from"./LineChart-Buq6P1e6.js";import{R as s}from"./zIndexSlice-Cc7xggiV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B4vrAzFj.js";import{X as d}from"./XAxis-COz_3JiT.js";import{Y as y}from"./YAxis-BZkq0ljo.js";import{L as u}from"./Legend-DRYaZWqE.js";import{L as h}from"./Line-BKzFi3ba.js";import{T as g}from"./Tooltip-R5mU7kcD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BqyPZ_B5.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./viewport-uVLi2Now.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./CartesianChart-MPXcqJ1y.js";import"./chartDataContext-ADO8M4Mx.js";import"./CategoricalChart-DSD3K0Mv.js";import"./getTicks-DywpXqrP.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./Layer-AHpcJDok.js";import"./Label-DC2hEzNi.js";import"./types-D_ggksNf.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B6nhh0zp.js";import"./symbol-D8GUTbHh.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CyVOutF4.js";import"./step-Cu5HHFAw.js";import"./useAnimationId-CMqlFmYP.js";import"./dataEntryStyles-CytFVv5c.js";import"./ActivePoints-DFfRcxCR.js";import"./Dot-CJvph6ta.js";import"./activeStyles-DMv41OrZ.js";import"./ErrorBarContext-B9SAivO4.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./useIsDotOffScreen-BtXqGePo.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./useEffectiveDataKey-CzoCNsW1.js";import"./Cross-B16iIWTH.js";import"./Rectangle-DE7_fkHa.js";import"./util-Dxo8gN5i.js";import"./Sector-DLfYXsgN.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
