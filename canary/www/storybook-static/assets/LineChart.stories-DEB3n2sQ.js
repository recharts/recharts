import{r as i,R as e}from"./iframe-SyaU68yF.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-D0bYNHH1.js";import{R as C}from"./zIndexSlice-CtNrcv30.js";import{L as s}from"./Line-DXASgygX.js";import{X as p}from"./XAxis-CLZvhB6l.js";import{T as c}from"./Tooltip-CzY0LXnS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DPkCh3vb.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./axisSelectors-ByZTXujw.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ClxiSEd_.js";import"./index-Br2H4P_V.js";import"./index-B1y26Eso.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./getRadiusAndStrokeWidthFromDot--GsJJWGX.js";import"./Layer-D8iz9DIZ.js";import"./Curve-CtL_P7_u.js";import"./types-jx6leKxW.js";import"./step-CZIiDLUI.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./dataEntryStyles-DKZoePGl.js";import"./Label-BPPfrLQK.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./ActivePoints-D3gGI0mI.js";import"./Dot-DRcnzIEh.js";import"./activeStyles-C0ZUBH63.js";import"./useAnimationId-CWdFf4Aj.js";import"./Symbols-GbjClDzx.js";import"./symbol-C1dSnPg6.js";import"./ErrorBarContext-BBt92v7D.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./useEffectiveDataKey-CkNkDFTM.js";import"./CartesianAxis-D3oS1Rpw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-C45f9rXS.js";import"./uniqBy-uEPuJ8Zf.js";import"./iteratee-pXtvU3LM.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BGIRXhtE.js";import"./Rectangle-Bz_YR18k.js";import"./util-Dxo8gN5i.js";import"./Sector-MctjQI0P.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
