import{r as i,R as e}from"./iframe-CeBSPN2k.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CrOXQCew.js";import{R as C}from"./zIndexSlice-CNF7LnS9.js";import{L as s}from"./Line-JIDOCR9o.js";import{X as p}from"./XAxis-Ip5X4z8P.js";import{T as c}from"./Tooltip-rmKSghUa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-5HwbiqPa.js";import"./resolveDefaultProps-DwKaKvMY.js";import"./get-CjriyByo.js";import"./axisSelectors-C_RL99PO.js";import"./redux-toolkit.esm-DdTJZi84.js";import"./index-Bl54J6EG.js";import"./index-De1j8qoC.js";import"./polarAxisSelectors-CFnsOqNj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgO_6jTK.js";import"./index-hQo36zuL.js";import"./index-DFlSSHrO.js";import"./renderedTicksSlice-Cw4G7JA2.js";import"./index-DORPo9Ku.js";import"./fillDefinitions-CUF6CvXR.js";import"./CartesianChart-facdaC6T.js";import"./chartDataContext-CXqWIfVb.js";import"./CategoricalChart-CRNa2_fh.js";import"./getRadiusAndStrokeWidthFromDot-C0aatvX4.js";import"./Layer-BRPsRbiC.js";import"./Curve-DpMOikYH.js";import"./types-CGZ84FAo.js";import"./step-c-sV3qMf.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B4ZCveqy.js";import"./Label-CjqfcY4K.js";import"./Text-CqPKqPuy.js";import"./ZIndexLayer-C_tCT1Fa.js";import"./ActivePoints-CXcOqVqZ.js";import"./Dot-6J0_Tavd.js";import"./activeStyles-BwJNqIGI.js";import"./useAnimationId-DJF3lGVU.js";import"./Symbols-BLqGiype.js";import"./symbol-CMqzKNCe.js";import"./ErrorBarContext-DSFQjAKN.js";import"./SetGraphicalItem-II_A6bNU.js";import"./ActiveShapeUtils-hVusciCH.js";import"./useEffectiveDataKey-De-0gloK.js";import"./CartesianAxis-BFsOrEW5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-4Ij2rA6_.js";import"./uniqBy-C--pq_d-.js";import"./iteratee-D66VOrow.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CXr7xrd_.js";import"./Rectangle-BFilvmLQ.js";import"./util-Dxo8gN5i.js";import"./Sector-7kLAjl8c.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Ke as __namedExportsOrder,we as default};
