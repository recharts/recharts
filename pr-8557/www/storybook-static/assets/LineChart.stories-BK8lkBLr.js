import{r as i,R as e}from"./iframe-BolOLLeG.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-C41Oy9L8.js";import{R as C}from"./zIndexSlice-QOs94_CR.js";import{L as s}from"./Line-CDVpXIUG.js";import{X as p}from"./XAxis-DCUTrsPG.js";import{T as c}from"./Tooltip-CJvjc7Ry.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DZzXQygx.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DaG8gU40.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./polarAxisSelectors-BFO7qubN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Layer-D3qv75IC.js";import"./Curve-DB9NQ1Dz.js";import"./types-CoWrQwE8.js";import"./step-CSlOLLEs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-hohNbZxP.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./activeStyles-DIwzImz2.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./ErrorBarContext-CpLc34-o.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./useEffectiveDataKey-DxguCrlz.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D_fgq5cK.js";import"./Rectangle-QzZ5gwgN.js";import"./util-Dxo8gN5i.js";import"./Sector-1iJXZpUW.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
