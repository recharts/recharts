import{r as i,R as e}from"./iframe-BJqYs9KD.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-z1P_agW-.js";import{R as C}from"./zIndexSlice-Cfc5DjQx.js";import{L as s}from"./Line-BNvFHAVL.js";import{X as p}from"./XAxis-D0itBAqf.js";import{T as c}from"./Tooltip-BW55Jaix.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C2_7wUKT.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-8V0jxBjE.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./getMaxDotSize-B8dHGiPP.js";import"./dataEntryStyles-DTdnSlQ7.js";import"./Label-vQls_-Wo.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./Layer-C5oO7W6I.js";import"./Curve-DfcFzxul.js";import"./types-DDowzU7b.js";import"./step-CJjPoMQx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-COfsNFIs.js";import"./ActivePoints-qQRIdAMy.js";import"./Dot-pYlUfqDL.js";import"./Symbols-DL8JQhnV.js";import"./symbol-DnMLwxgq.js";import"./activeStyles-CNJm9eGL.js";import"./ErrorBarContext-CYD_mVFV.js";import"./SetGraphicalItem-BI4RdWLq.js";import"./ActiveShapeUtils-ClRiZmpf.js";import"./useEffectiveDataKey-CIxwXC8v.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DGF7CqFb.js";import"./Rectangle-sjzzaa_5.js";import"./util-Dxo8gN5i.js";import"./Sector-Nd6uHPra.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
