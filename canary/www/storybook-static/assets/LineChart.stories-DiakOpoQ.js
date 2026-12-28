import{r as i,R as e}from"./iframe-Csn-K9_6.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CGdQTAFU.js";import{R as C}from"./zIndexSlice-DJvDNEjw.js";import{L as s}from"./Line-CtomJM8b.js";import{X as p}from"./XAxis-BQkIhLz_.js";import{T as c}from"./Tooltip-DwZz-8gK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-zIvkgIn-.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CtVsR7p-.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./viewport-Y7aZOmMz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./once-Cymp7K-m.js";import"./Layer-j6zdgyMk.js";import"./Curve-n0GeO2bB.js";import"./types-6T21v-O7.js";import"./step-CMKZE1Z9.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./useAnimationId-DDslpo8V.js";import"./dataEntryStyles-C6G9NFG6.js";import"./Label-D7Zeoa44.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./activeStyles-BYyenTz7.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./useEffectiveDataKey-U-2-XE7f.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./getTicks-CtQvUR8m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CZHafF4M.js";import"./Rectangle-BJlwLFn9.js";import"./util-Dxo8gN5i.js";import"./Sector-BQ4M0vha.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
