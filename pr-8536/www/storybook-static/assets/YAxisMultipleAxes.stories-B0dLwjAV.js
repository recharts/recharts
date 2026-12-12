import{R as t}from"./iframe-Cl8ahVzh.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bq1BCDR5.js";import{R as l}from"./zIndexSlice-wGXXZMhr.js";import{C as x}from"./ComposedChart-Sd6BEIwc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C7SkiSPS.js";import{L as a}from"./Line-CziizZg0.js";import{X as c}from"./XAxis-BBLH4e-N.js";import{T as g}from"./Tooltip-xlbs0XT1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./Label-CWVszOgI.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D4evIT1j.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./axisSelectors-BVR3MIK4.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B6aMLmTU.js";import"./tags-1ets24TJ.js";import"./Layer-BdKtCQBN.js";import"./types-Cv2Rthn_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./RechartsWrapper-DrOP0iCy.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DXlfGFQS.js";import"./Rectangle-B6LPhNlz.js";import"./useAnimationId-kw2uBcLp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./tooltipContext-C7YhiuRS.js";import"./ErrorBarContext-BCBEkvtq.js";import"./activeStyles-DP6MNN7L.js";import"./SetGraphicalItem-IxpxssEk.js";import"./getZIndexFromUnknown-yWO803oy.js";import"./useEffectiveDataKey-BBlWQMLo.js";import"./getRadiusAndStrokeWidthFromDot-BmMUmE9H.js";import"./Curve-CkNahZfS.js";import"./step-CKCVYll_.js";import"./path-BBMZd4YL.js";import"./ActivePoints--70uDyfw.js";import"./Dot-BIxnMTSP.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DytAORad.js";import"./Sector-B98aawjw.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
