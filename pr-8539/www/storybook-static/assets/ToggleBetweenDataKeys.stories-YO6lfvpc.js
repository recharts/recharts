import{r as p,R as t}from"./iframe-B4WfrjV5.js";import{L as m}from"./LineChart-4QT1u4az.js";import{R as s}from"./zIndexSlice-CWe5rCWv.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-qfg6y6TQ.js";import{X as d}from"./XAxis-B7_PHHZk.js";import{Y as y}from"./YAxis-B4-AHb-4.js";import{L as u}from"./Legend-BjNiReli.js";import{L as h}from"./Line-BFukzsRC.js";import{T as g}from"./Tooltip-BY_v75Iu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CtpdI4G4.js";import"./resolveDefaultProps-CJmHMrgT.js";import"./get-DkFe6FfX.js";import"./axisSelectors-cvDb3B3g.js";import"./redux-toolkit.esm-DHsH327o.js";import"./index-UNjRWFBI.js";import"./index-C9vhLp4N.js";import"./polarAxisSelectors-zvW0-rq8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3Vg8AqYe.js";import"./index-B039vTyP.js";import"./renderedTicksSlice-Ci86WYqC.js";import"./index-D8qeFt8k.js";import"./fillDefinitions-BvevSOv6.js";import"./CartesianChart-C3ss0-gY.js";import"./chartDataContext-DNGGLmMS.js";import"./CategoricalChart-qbeU0GlY.js";import"./CartesianAxis-vTnq081W.js";import"./tags-1ets24TJ.js";import"./Layer-3wc27d0N.js";import"./Text-Dag8ZN0S.js";import"./ZIndexLayer-BwgFtwUe.js";import"./Label-5usoDu6Z.js";import"./types-BwUXfe61.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CqZMlCzu.js";import"./symbol-BdRSspEG.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-B-105mTz.js";import"./Curve-CseR_iao.js";import"./step-BbZ6MB0o.js";import"./useAnimationId-DbiIv3sy.js";import"./dataEntryStyles-D_YNvkPY.js";import"./ActivePoints-C0PdZ3il.js";import"./Dot-yBVvuEgF.js";import"./activeStyles-5nq0w7MA.js";import"./ErrorBarContext-Ny7ZfhJC.js";import"./SetGraphicalItem-BAtMz9q-.js";import"./ActiveShapeUtils-C1GWpz8f.js";import"./useEffectiveDataKey-CcTJwG_X.js";import"./Cross-Bs94lOYx.js";import"./Rectangle-9ghEYqAu.js";import"./util-Dxo8gN5i.js";import"./Sector-CZghQzTS.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
