import{r as i,R as e}from"./iframe-25SgtaQ2.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-NpIoZrie.js";import{R as C}from"./zIndexSlice-C7M5reVY.js";import{L as s}from"./Line-Dq5IQ9_3.js";import{X as p}from"./XAxis-BdN7Qk1B.js";import{T as c}from"./Tooltip-BvYk54dU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dbo5sz8r.js";import"./resolveDefaultProps-UBoi2Sg8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B8qBnDiG.js";import"./redux-toolkit.esm-C45XkcTN.js";import"./index-B-EcK09u.js";import"./index-C1HO_YY8.js";import"./polarAxisSelectors-Csc4DKL_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-j5TH2vaA.js";import"./index-Cd1QIUbL.js";import"./renderedTicksSlice-DMAbPBe3.js";import"./index-kXpQY95D.js";import"./fillDefinitions-PFf30y5w.js";import"./CartesianChart-w3QAO7oW.js";import"./chartDataContext-B1nrqHdl.js";import"./CategoricalChart-DxOYunwh.js";import"./getRadiusAndStrokeWidthFromDot-WgIkWlxQ.js";import"./Layer-CiCD1wu9.js";import"./Curve-CG5AexMU.js";import"./types-DysfE8QQ.js";import"./step-CKqQwnZo.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BGhdQ1FH.js";import"./dataEntryStyles-CzLMzSWp.js";import"./Label-Cm87CCdn.js";import"./Text-Cgcw9N4w.js";import"./ZIndexLayer-BSlcqeak.js";import"./ActivePoints-roKruvn3.js";import"./Dot-jpDm161s.js";import"./activeStyles-Dh1XJVdb.js";import"./Symbols-D3qEqDrP.js";import"./symbol-C12ysa3o.js";import"./ErrorBarContext-BCHP93Ye.js";import"./SetGraphicalItem-7hn-H4aM.js";import"./ActiveShapeUtils-D6QA4XHr.js";import"./useEffectiveDataKey-BAHiNkwc.js";import"./CartesianAxis-D5xGIPAL.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-wqlsSkk8.js";import"./Rectangle-CDaFSmd3.js";import"./util-Dxo8gN5i.js";import"./Sector-BU3N_yrW.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};
