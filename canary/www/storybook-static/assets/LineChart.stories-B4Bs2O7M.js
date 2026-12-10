import{r as i,R as e}from"./iframe-BQuQf-_C.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CoDf8_Dr.js";import{R as C}from"./zIndexSlice-ChFLwOWW.js";import{L as s}from"./Line-3Xtv_cAW.js";import{X as p}from"./XAxis-TXrzrFHX.js";import{T as c}from"./Tooltip-LJTpUJFX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CkWuNeSQ.js";import"./resolveDefaultProps-CD9cqm4f.js";import"./get-DkFe6FfX.js";import"./axisSelectors-dt6vU28N.js";import"./redux-toolkit.esm-D-dIouTB.js";import"./index-BBuamjEv.js";import"./index-B3AqEf65.js";import"./polarAxisSelectors-BTzcG8Zo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BxBqtnHC.js";import"./index-kLMD1fWd.js";import"./renderedTicksSlice-CMJWSazh.js";import"./index-DuFR1qMU.js";import"./fillDefinitions-_VNbgx2b.js";import"./CartesianChart-D9nUfS4V.js";import"./chartDataContext-BOojKRQS.js";import"./CategoricalChart-olnCsR4b.js";import"./getRadiusAndStrokeWidthFromDot-DX4w6A1a.js";import"./Layer-CQPvILty.js";import"./Curve-SxA7h-6q.js";import"./types-RBiYJc71.js";import"./step-CZYw-xmh.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DfcOQyMU.js";import"./dataEntryStyles-DH6C5Zp8.js";import"./Label-JYcbHtfC.js";import"./Text-JqyC4B9c.js";import"./ZIndexLayer-CeMqIXzM.js";import"./ActivePoints-BGN-i3hj.js";import"./Dot-B54ka4yk.js";import"./activeStyles-DQop2Xsr.js";import"./Symbols-rMxVZ9BG.js";import"./symbol--gRScv8Z.js";import"./ErrorBarContext-BjZgATn7.js";import"./SetGraphicalItem-UdljUljB.js";import"./ActiveShapeUtils-CgvgwgL3.js";import"./useEffectiveDataKey-CdG7Pfmp.js";import"./CartesianAxis-BN7JVP-7.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CRRMD8AT.js";import"./Rectangle-DU9rpoKk.js";import"./util-Dxo8gN5i.js";import"./Sector-DOAlznpu.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
