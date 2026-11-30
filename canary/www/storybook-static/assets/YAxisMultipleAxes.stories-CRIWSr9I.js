import{R as t}from"./iframe-CeBSPN2k.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BkpbR7ri.js";import{R as l}from"./zIndexSlice-CNF7LnS9.js";import{C as x}from"./ComposedChart-BvDnlxZ1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BxRkRHPU.js";import{L as a}from"./Line-JIDOCR9o.js";import{X as c}from"./XAxis-Ip5X4z8P.js";import{T as g}from"./Tooltip-rmKSghUa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwKaKvMY.js";import"./get-CjriyByo.js";import"./Label-CjqfcY4K.js";import"./Text-CqPKqPuy.js";import"./ZIndexLayer-C_tCT1Fa.js";import"./index-Bl54J6EG.js";import"./index-De1j8qoC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFnsOqNj.js";import"./redux-toolkit.esm-DdTJZi84.js";import"./axisSelectors-C_RL99PO.js";import"./diverging-BgO_6jTK.js";import"./CartesianAxis-BFsOrEW5.js";import"./Layer-BRPsRbiC.js";import"./types-CGZ84FAo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cw4G7JA2.js";import"./index-hQo36zuL.js";import"./index-DFlSSHrO.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-5HwbiqPa.js";import"./index-DORPo9Ku.js";import"./fillDefinitions-CUF6CvXR.js";import"./CartesianChart-facdaC6T.js";import"./chartDataContext-CXqWIfVb.js";import"./CategoricalChart-CRNa2_fh.js";import"./dataEntryStyles-B4ZCveqy.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BFilvmLQ.js";import"./useAnimationId-DJF3lGVU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hVusciCH.js";import"./tooltipContext-BqZO-mu6.js";import"./ErrorBarContext-DSFQjAKN.js";import"./activeStyles-BwJNqIGI.js";import"./SetGraphicalItem-II_A6bNU.js";import"./getZIndexFromUnknown-DpfjQRxl.js";import"./useEffectiveDataKey-De-0gloK.js";import"./omit-CA1dlR8G.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C0aatvX4.js";import"./Curve-DpMOikYH.js";import"./step-c-sV3qMf.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CXcOqVqZ.js";import"./Dot-6J0_Tavd.js";import"./Symbols-BLqGiype.js";import"./symbol-CMqzKNCe.js";import"./getUniqPayload-4Ij2rA6_.js";import"./uniqBy-C--pq_d-.js";import"./iteratee-D66VOrow.js";import"./Cross-CXr7xrd_.js";import"./Sector-7kLAjl8c.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
