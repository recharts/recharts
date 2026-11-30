import{r as i,R as e}from"./iframe-CyvoaI2f.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Cqy2Pp45.js";import{R as C}from"./zIndexSlice-CGdKvN4K.js";import{L as s}from"./Line-Zkx-cl-1.js";import{X as p}from"./XAxis-O1fRNMI6.js";import{T as c}from"./Tooltip-Djw0U10_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./axisSelectors-BEIGaEfo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./getRadiusAndStrokeWidthFromDot-COXdcGAE.js";import"./Layer-CYobZGeM.js";import"./Curve-DMVxi_K9.js";import"./types-BBMl7UTi.js";import"./step-9SMXsRB3.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BFDD8TpH.js";import"./Label-CkoehWAX.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./ActivePoints-Bm7v5H0r.js";import"./Dot-MpT8XidL.js";import"./activeStyles-zCSCKdVv.js";import"./useAnimationId-B-7ZAcIp.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./ErrorBarContext-DbtUG1lq.js";import"./SetGraphicalItem-gL808_3Y.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./CartesianAxis-_1UlOf_k.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BLwZu9Pi.js";import"./uniqBy-CXaoZRw4.js";import"./iteratee-CFhSzKlO.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BDyYUXpo.js";import"./Rectangle-BKpTv3U4.js";import"./util-Dxo8gN5i.js";import"./Sector-CtIiAnux.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
