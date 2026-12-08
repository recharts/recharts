import{r as p,R as t}from"./iframe-BsA5CqBd.js";import{L as n}from"./LineChart-Ccbp5G8o.js";import{R as s}from"./zIndexSlice-CTZSpi5O.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BMk4JttY.js";import{X as d}from"./XAxis-B85BYO7c.js";import{Y as y}from"./YAxis-DzW9XyOx.js";import{L as u}from"./Legend-Dt1U3Yov.js";import{L as h}from"./Line-CCcKNfR_.js";import{T as g}from"./Tooltip-BcRvNnL8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Crxvf9tg.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./axisSelectors-CReshegT.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./CartesianAxis-Ci87u8wd.js";import"./Layer-B48BI3jL.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./Label-D5k2RUrt.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dl987FLv.js";import"./uniqBy-Dw--HoiA.js";import"./iteratee-DmHjcMYQ.js";import"./isArguments-xMFJhV03.js";import"./getRadiusAndStrokeWidthFromDot-Cgb_ZLVh.js";import"./Curve-BGA6gQCq.js";import"./step-C0m9nBVz.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./useAnimationId-D6kfLwxh.js";import"./dataEntryStyles-Cpzy94PD.js";import"./ActivePoints-TRt032LU.js";import"./Dot-Dlh4-uv3.js";import"./activeStyles-BqIozJbk.js";import"./ErrorBarContext-mNJu_IuT.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./Cross-DfdwVD5k.js";import"./Rectangle-Dvu9_aSz.js";import"./util-Dxo8gN5i.js";import"./Sector-Dapbp1Sn.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
