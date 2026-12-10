import{R as t}from"./iframe-ldjPnwNq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-v_ILPV-j.js";import{R as l}from"./zIndexSlice-CWQVzUn_.js";import{C as x}from"./ComposedChart-Dx5BLwMM.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-lH0Kl7a_.js";import{L as a}from"./Line-DMBiomki.js";import{X as c}from"./XAxis-CCF_5ISb.js";import{T as g}from"./Tooltip-CW-oBC_a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DW9HruWU.js";import"./get-DkFe6FfX.js";import"./Label-D8LhKZx9.js";import"./Text-nxFVkRxN.js";import"./ZIndexLayer-BeBUciP3.js";import"./index-Dh90MEeP.js";import"./index-CnU6H8kL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-i1qbfnA6.js";import"./redux-toolkit.esm-DtO8tgaf.js";import"./axisSelectors-CFI8MmCU.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BWC08kmg.js";import"./tags-1ets24TJ.js";import"./Layer-QFGgiNib.js";import"./types-BUFIA0AC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BSRKYl-a.js";import"./index-CxtBWinF.js";import"./index-wfjthjH1.js";import"./RechartsWrapper-Ba7cQe77.js";import"./index-CBfr3y_q.js";import"./fillDefinitions-Dc0Kj2qs.js";import"./CartesianChart-C7vC4TdO.js";import"./chartDataContext-qoYZSvFz.js";import"./CategoricalChart-BvxC1sVT.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-c-ww71Vp.js";import"./Rectangle-D2mMPccL.js";import"./useAnimationId-DYwXXcKC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils--FEi1-7u.js";import"./tooltipContext-MpbQhYD9.js";import"./ErrorBarContext-NpFihdG5.js";import"./activeStyles-DbcIcb2v.js";import"./SetGraphicalItem-DhMgD5cS.js";import"./getZIndexFromUnknown-B_86lXRR.js";import"./useEffectiveDataKey-CVhXjqrT.js";import"./getRadiusAndStrokeWidthFromDot-K_SjO8Yk.js";import"./Curve-CgmxUmQT.js";import"./step-C7IFWB76.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DGhu5a-3.js";import"./Dot-j4MArDmQ.js";import"./Symbols--cqTL8Yj.js";import"./symbol-CW74eO6a.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-TA5rWFvt.js";import"./Sector-B6LgW1Qs.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
