import{r as i,R as e}from"./iframe-BWevS_TS.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DrZ4LQ6a.js";import{R as C}from"./zIndexSlice-DG8K53HJ.js";import{L as s}from"./Line-Ctgg01pm.js";import{X as p}from"./XAxis-Cdt1K1s0.js";import{T as c}from"./Tooltip-B--ikcge.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D1ytBsdG.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D8B5ult-.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./getRadiusAndStrokeWidthFromDot-B5koWCJZ.js";import"./Layer-1eodbSP9.js";import"./Curve-02k30vdm.js";import"./types-B6ki1BYM.js";import"./step-BtHg_Zm_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-kJe4Q-Qc.js";import"./dataEntryStyles-Da-oL8hN.js";import"./Label-vyM9HoKP.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./ActivePoints-BbX7xMR9.js";import"./Dot-2S3QW1nT.js";import"./activeStyles-BG5QYXNK.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./ErrorBarContext-CnDhT8Gs.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./useEffectiveDataKey-Bh6VsBT0.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CHp4kWvZ.js";import"./Rectangle-DXt_4f5p.js";import"./util-Dxo8gN5i.js";import"./Sector-c2odz8Dt.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
