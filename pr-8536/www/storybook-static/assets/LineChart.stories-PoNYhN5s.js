import{r as i,R as e}from"./iframe-DdNTVySf.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DNejKUaK.js";import{R as C}from"./zIndexSlice-B75EmlFU.js";import{L as s}from"./Line-BwH9dXWz.js";import{X as p}from"./XAxis-CC_E6ZTb.js";import{T as c}from"./Tooltip-B0psVfuU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DDcnYx5T.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DWS6TQ7j.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./getRadiusAndStrokeWidthFromDot-BRMccIrf.js";import"./Layer-CJYG2dm4.js";import"./Curve-RGQkZn57.js";import"./types--KO_cG4f.js";import"./step-NhWkRdQk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CWtjqqtC.js";import"./dataEntryStyles-CWGipcp_.js";import"./Label-dP-Z6EDH.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./ActivePoints-CJiUnYfw.js";import"./Dot-CIIFl6qt.js";import"./activeStyles-Be80dC9R.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./useEffectiveDataKey-BhwIma1g.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CYjcjyTo.js";import"./Rectangle-CjQqSfqD.js";import"./util-Dxo8gN5i.js";import"./Sector-DI-WaOVv.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
