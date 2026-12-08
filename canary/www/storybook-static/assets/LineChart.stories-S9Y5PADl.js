import{r as i,R as e}from"./iframe-C6c2jB4L.js";import{L as m}from"./LineChartArgs-Db190lXF.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-wL-JC6RH.js";import{R as C}from"./zIndexSlice-Drbx3gdw.js";import{L as s}from"./Line-Dpv2sP-6.js";import{X as p}from"./XAxis-BV5skYy-.js";import{T as c}from"./Tooltip-DIfnJUoF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dm2VbmvO.js";import"./resolveDefaultProps-DCJT5tWV.js";import"./get-DleaNqK5.js";import"./axisSelectors-CLHnrIg0.js";import"./redux-toolkit.esm-B3JShQKA.js";import"./index-BuVqOJyZ.js";import"./index-BtI3Y_pd.js";import"./polarAxisSelectors-Cvkhr-wI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C5bCkZjo.js";import"./index-B_K7h5Kd.js";import"./renderedTicksSlice-CnqHBqft.js";import"./index-C_JL4zJl.js";import"./fillDefinitions-BxT4sisq.js";import"./CartesianChart-DiZB4bf9.js";import"./chartDataContext-BmiG-PGw.js";import"./CategoricalChart-ksm0bf4F.js";import"./getRadiusAndStrokeWidthFromDot-C5TaQXZi.js";import"./Layer-CvvpFbTz.js";import"./Curve-DxVaUYo0.js";import"./types-CHsuTjVX.js";import"./step-wcU5vJvd.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-QrclTCEk.js";import"./useAnimationId-De3l1H8l.js";import"./dataEntryStyles-DdYHwsXU.js";import"./Label-DOo6hl5R.js";import"./Text-BLN3vRfk.js";import"./ZIndexLayer-Bnuxg1fH.js";import"./ActivePoints-Db8dxwWk.js";import"./Dot-DWs2hkRh.js";import"./activeStyles-BaZfMbLL.js";import"./Symbols-d4YsiNiM.js";import"./symbol-BxX0emZa.js";import"./ErrorBarContext-CJvT4p0C.js";import"./SetGraphicalItem-CC1HnwJq.js";import"./ActiveShapeUtils-ZUFfzXWw.js";import"./useEffectiveDataKey-L4bOWji7.js";import"./CartesianAxis-DBHkuRjx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-69oujqBf.js";import"./Rectangle-Br_LKn-m.js";import"./util-Dxo8gN5i.js";import"./Sector-CpE-eb4E.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
