import{r as i,R as e}from"./iframe-DsvcyyBw.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DpBAfqle.js";import{R as C}from"./zIndexSlice-FpOkUw68.js";import{L as s}from"./Line-VxSwTIoq.js";import{X as p}from"./XAxis-D72ftAYx.js";import{T as c}from"./Tooltip-CogMei-g.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BVN4_jmV.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ce8g5UNv.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./once-Cymp7K-m.js";import"./Layer-1Mg9jwii.js";import"./Curve-DcmMtHPt.js";import"./types-CtVTsEBO.js";import"./step-BgXAaQbc.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./useAnimationId-OtjbZFe5.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./Label-QaGkZbQG.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./ActivePoints-VO6FXViJ.js";import"./Dot-Ca6tpUyQ.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./activeStyles-BLWZL_4Y.js";import"./ErrorBarContext-BzBEfJQH.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./useIsDotOffScreen-Cq79YPwI.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./useEffectiveDataKey-ByakoVs4.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C8Rx0f7i.js";import"./Rectangle-DucrBNHQ.js";import"./util-Dxo8gN5i.js";import"./Sector-dxfuEr1P.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
