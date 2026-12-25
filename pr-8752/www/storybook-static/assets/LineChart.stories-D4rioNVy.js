import{r as i,R as e}from"./iframe-CyXca7uZ.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-8n5kxgye.js";import{R as C}from"./zIndexSlice-cBNp_1Al.js";import{L as s}from"./Line-DWHu3I4m.js";import{X as p}from"./XAxis-Bp0dZpyz.js";import{T as c}from"./Tooltip-BsdqXS0G.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DWaKDzz1.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ZYxGY_UC.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B7qC11tx.js";import"./index--RuheH4G.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./once-Cymp7K-m.js";import"./Layer-DvQ9Ianf.js";import"./Curve-CQg2oLWp.js";import"./types-hWD8Lya1.js";import"./step-Co_krgXv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DaIufYW7.js";import"./dataEntryStyles-CXgABA36.js";import"./Label-DPDfbe_w.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./ActivePoints-CV4njewT.js";import"./Dot-BzJc6zKJ.js";import"./Symbols-B6hJzkZp.js";import"./symbol-CfSL_ueN.js";import"./activeStyles-OBIkZwuM.js";import"./ErrorBarContext-Djnm78PX.js";import"./SetGraphicalItem-ChpZiN84.js";import"./useIsDotOffScreen-BkTvTDIC.js";import"./ActiveShapeUtils-CndXeXQ-.js";import"./useEffectiveDataKey-Bu4lYF27.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CG2boB2a.js";import"./Rectangle-C5cWcVAY.js";import"./util-Dxo8gN5i.js";import"./Sector-8PuxcGKc.js";const Se={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},we=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,we as __namedExportsOrder,Se as default};
