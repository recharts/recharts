import{r as i,R as e}from"./iframe-DnN01vHc.js";import{L as m}from"./LineChartArgs-_4Tl32i6.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-oC3HllkK.js";import{R as C}from"./zIndexSlice-D3gpD6xF.js";import{L as s}from"./Line-DfM9iJb-.js";import{X as p}from"./XAxis-CcvuoObq.js";import{T as c}from"./Tooltip-BBWbwmdm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BbuTxQX8.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./axisSelectors-DpQnCAUq.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./getRadiusAndStrokeWidthFromDot-N5XKQDiv.js";import"./Layer-fXjnh_Ub.js";import"./Curve-BmHcgOdA.js";import"./types-Bvjo7pxI.js";import"./step-DJu0bsI1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./dataEntryStyles-BhtlkZv_.js";import"./Label-COanspfY.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./ActivePoints-BfwfRezb.js";import"./Dot-BU6jvBmj.js";import"./activeStyles-BXhwpEv0.js";import"./useAnimationId-C-g0fPcj.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./ErrorBarContext-F5L9pXiP.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./CartesianAxis-kYj2IwRr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-D7E7GSLd.js";import"./uniqBy-sczlkksm.js";import"./iteratee-C-FaSwGt.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Boew67QC.js";import"./Rectangle-DZFKJuZO.js";import"./util-Dxo8gN5i.js";import"./Sector-dOMZZZU4.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
