import{r as p,R as t}from"./iframe-CUSbe4ub.js";import{L as n}from"./LineChart-v2qBYKgR.js";import{R as s}from"./zIndexSlice-CmOK1ko4.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CrWt-w08.js";import{X as d}from"./XAxis-DEcKYjCp.js";import{Y as y}from"./YAxis-0k1mqaAB.js";import{L as u}from"./Legend-wd8_G05S.js";import{L as h}from"./Line-DEwTGCXf.js";import{T as g}from"./Tooltip-CWeaoZQw.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Baj-kcT7.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-THeD19Vk.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./getTicks-B8mudKBU.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./Layer-i2wq7CbD.js";import"./Label-BYo66Wkp.js";import"./types-Dkq0YXSG.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-C-mXbnPL.js";import"./step-Dryr6jsZ.js";import"./useAnimationId-U0Eh2UHC.js";import"./dataEntryStyles-CH2Av9ck.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./activeStyles-CKBp_SfU.js";import"./ErrorBarContext-CdvvzSTr.js";import"./SetGraphicalItem-D_ehySEa.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./Cross-Ed2HmkZN.js";import"./Rectangle-BYp3zzqw.js";import"./util-Dxo8gN5i.js";import"./Sector-bEYsH3Ci.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
