import{r as i,R as e}from"./iframe-Bzy1R4Mh.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-7-m_fwSM.js";import{R as C}from"./zIndexSlice-C4QPC27d.js";import{L as s}from"./Line-Dgfq2-tp.js";import{X as p}from"./XAxis-BXDQCwlg.js";import{T as c}from"./Tooltip-CXQuPLlk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CbUFGcji.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./axisSelectors-DG2-qV7n.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./polarAxisSelectors-CV12QELh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3o20Fs7.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./getRadiusAndStrokeWidthFromDot-CVnF6rC3.js";import"./Layer-BpmlSBDD.js";import"./Curve-Dw2nU5fn.js";import"./types-W-9cEL2s.js";import"./step-CNJ65p-f.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./dataEntryStyles-CtrsEq_1.js";import"./Label-kKpb4Fte.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./ActivePoints-DBe1kSjD.js";import"./Dot-CymwkyqV.js";import"./activeStyles-DrXJZYoa.js";import"./useAnimationId-DPO7VrZV.js";import"./Symbols-CB_9kVvH.js";import"./symbol-CGVXWr22.js";import"./ErrorBarContext-Ceegd3QO.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./CartesianAxis-CoBcgkgU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-YDu0XlnK.js";import"./uniqBy-doXxN27J.js";import"./iteratee-D-4cmkow.js";import"./isArguments-D_mRQkS-.js";import"./Cross-go01LItL.js";import"./Rectangle-Bk4SPnGN.js";import"./util-Dxo8gN5i.js";import"./Sector-DxB0YGT-.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
