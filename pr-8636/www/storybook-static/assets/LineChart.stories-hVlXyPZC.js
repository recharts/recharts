import{r as i,R as e}from"./iframe-DzGq_DUr.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-tCazlV5t.js";import{R as C}from"./zIndexSlice-D0SO8wn-.js";import{L as s}from"./Line-CljESJ2L.js";import{X as p}from"./XAxis-DF8-4Vg5.js";import{T as c}from"./Tooltip-JLKQwDYs.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ce8_1rUF.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./axisSelectors-0MwBcBSj.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./getMaxDotSize-fMLTzFJi.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Label-DXeT-eqt.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./Layer-CDn-xHBY.js";import"./Curve-TDcXrb3W.js";import"./types-BJ7ltILu.js";import"./step-DvKIzDvM.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ii_Rf6Nq.js";import"./ActivePoints-DrpggTYS.js";import"./Dot-MYxiD7km.js";import"./Symbols-Bfrfaad6.js";import"./symbol-Bc-tfAm1.js";import"./activeStyles-CLOM7r5U.js";import"./ErrorBarContext-D3RDTtB0.js";import"./SetGraphicalItem-LVqpeago.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./useEffectiveDataKey-DUMFOcy8.js";import"./CartesianAxis-Bq_06ov0.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CbS3O-50.js";import"./Rectangle-CfPGZBBY.js";import"./util-Dxo8gN5i.js";import"./Sector-DbNlTj1Z.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
