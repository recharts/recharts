import{r as i,R as e}from"./iframe-CMgWuG5o.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Cleq50Wn.js";import{R as C}from"./zIndexSlice-DPV77uGV.js";import{L as s}from"./Line-xePeJQk8.js";import{X as p}from"./XAxis-jMcaALF_.js";import{T as c}from"./Tooltip-DzztIVzo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6nUhMKf.js";import"./resolveDefaultProps-B1w2pSNC.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CxEkDYUk.js";import"./redux-toolkit.esm-CROfrdH2.js";import"./index-umjJUOKA.js";import"./index-H1liPWUn.js";import"./polarAxisSelectors-CUM6vVkz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BF23ZtNP.js";import"./index-Ctf-h0uP.js";import"./renderedTicksSlice-COfNDnVj.js";import"./index-D89kGAbZ.js";import"./fillDefinitions-KNt11l42.js";import"./CartesianChart-BzvurQRP.js";import"./chartDataContext-BHkOk9-2.js";import"./CategoricalChart-D4tEdBfQ.js";import"./getRadiusAndStrokeWidthFromDot-Cb6TOGel.js";import"./Layer-DFSmJ7gE.js";import"./Curve-CPXFvmcu.js";import"./types-BEG6rAjA.js";import"./step-BgrDou5W.js";import"./path-BBMZd4YL.js";import"./useAnimationId-AsQTRg6n.js";import"./dataEntryStyles-D_M9v0WP.js";import"./Label-CWaUQSWw.js";import"./Text-8p0yBSah.js";import"./ZIndexLayer-Bd4ZLqKb.js";import"./ActivePoints-kUdoE4xR.js";import"./Dot-B0RqxzM6.js";import"./activeStyles-DnYskYKf.js";import"./Symbols-CFI3BHgp.js";import"./symbol-CVTclEEu.js";import"./ErrorBarContext-ZL4zOdfp.js";import"./SetGraphicalItem-DfXB_crh.js";import"./ActiveShapeUtils-DRIiC2F6.js";import"./useEffectiveDataKey-DlOdJhIo.js";import"./CartesianAxis-B8_aERd0.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DnlXABMw.js";import"./Rectangle-CRDpR6Sg.js";import"./util-Dxo8gN5i.js";import"./Sector-K2nzFYVb.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
