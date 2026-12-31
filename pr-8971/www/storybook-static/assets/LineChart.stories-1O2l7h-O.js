import{r as i,R as e}from"./iframe-fxXOGGFJ.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BKBK_IsL.js";import{R as C}from"./zIndexSlice-ANnOZCR4.js";import{L as s}from"./Line-B58n6xCQ.js";import{X as p}from"./XAxis-CjGJWQ8W.js";import{T as c}from"./Tooltip-FTkKQZ3M.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BvzjDTss.js";import"./resolveDefaultProps-D65PdDQf.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CUYPvWCK.js";import"./redux-toolkit.esm-NNfPfEDG.js";import"./index-BBAptbjI.js";import"./index-eqkRxEhB.js";import"./viewport-BGTmJTTH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C2WKMQmN.js";import"./index-VjyPOBY2.js";import"./renderedTicksSlice-CRe6YrOc.js";import"./index-C83H5wcw.js";import"./fillDefinitions-BgSeNuLm.js";import"./CartesianChart-82Ipb7N8.js";import"./chartDataContext-Bmp9FsS7.js";import"./CategoricalChart-CwOofm3n.js";import"./once-Cymp7K-m.js";import"./Layer-CMlCeTA1.js";import"./Curve-BbLOz4XG.js";import"./types-qibUZlb0.js";import"./step-Oc__9YEV.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-C36DQqXA.js";import"./useAnimationId-DewFjA9Z.js";import"./dataEntryStyles-BlFv6p-n.js";import"./Label-DYUQmiOV.js";import"./Text-DqUdGcjc.js";import"./ZIndexLayer-D5r5QeH4.js";import"./ActivePoints-DSOe3nu7.js";import"./Dot-C28C-x_M.js";import"./Symbols-C_ohCHGx.js";import"./symbol--OsKWJvr.js";import"./activeStyles-CljZQPjT.js";import"./ErrorBarContext-CaTBC_Bc.js";import"./SetGraphicalItem-Cr1ubbld.js";import"./useIsDotOffScreen-DLdOYbIx.js";import"./ActiveShapeUtils-C57bNLqn.js";import"./useEffectiveDataKey-DsNnBcB5.js";import"./CartesianAxis-9Lw_USqR.js";import"./tags-1ets24TJ.js";import"./getTicks-CTPIAhJe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D5CrtQfz.js";import"./Rectangle-Bb-63nVm.js";import"./util-Dxo8gN5i.js";import"./Sector-CNDNHSWi.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
