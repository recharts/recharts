import{r as i,R as e}from"./iframe-B4e8_k8Z.js";import{L as m}from"./LineChartArgs-_4Tl32i6.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CWT0oi_H.js";import{R as C}from"./zIndexSlice-CdlBxSeW.js";import{L as s}from"./Line-97PvnYVA.js";import{X as p}from"./XAxis-BYsLajHC.js";import{T as c}from"./Tooltip-D_f-lpUa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CKHh1376.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./axisSelectors-Br9S66F8.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5NX7GHh.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./getRadiusAndStrokeWidthFromDot-WPPXHgvB.js";import"./Layer-Ba4bblTP.js";import"./Curve-BpAXyjK6.js";import"./types-efI9PxDn.js";import"./step-BNvFNA-I.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./dataEntryStyles-DYAHFhb6.js";import"./Label-DK8EA1j0.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./ActivePoints-Be-g7KLI.js";import"./Dot-AIh2C5oJ.js";import"./activeStyles-BzeVopT9.js";import"./useAnimationId-Dm8jPfkV.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./ErrorBarContext-CmEF10v0.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./CartesianAxis-CqyG1uVc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DNe7fAo9.js";import"./Rectangle-DdgYYmhH.js";import"./util-Dxo8gN5i.js";import"./Sector-VO2GY_Lv.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
