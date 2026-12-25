import{R as t}from"./iframe-CvO4KeTy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BxvDY2IZ.js";import{R as l}from"./zIndexSlice-BLPGZr3L.js";import{C as x}from"./ComposedChart-CRFrNJtv.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B16vJcS2.js";import{L as a}from"./Line-C7iP-osx.js";import{X as c}from"./XAxis-CCHbqT4f.js";import{T as g}from"./Tooltip-Cd3FhTf_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DytOu62W.js";import"./get-DkFe6FfX.js";import"./Label-4x3ZemZx.js";import"./Text-BBA0JZkL.js";import"./ZIndexLayer-DTt6FV5o.js";import"./index-S7wRooJ4.js";import"./index-NTa-RnHb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-lMrzxL5e.js";import"./redux-toolkit.esm-BEijHpaz.js";import"./axisSelectors-F6U43QMH.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Dy2zrpE0.js";import"./tags-1ets24TJ.js";import"./Layer-Bc6sTgOE.js";import"./types-BsUsy9HC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_bp24I8.js";import"./index-D90D__fh.js";import"./index-BlBYqT_N.js";import"./RechartsWrapper-Cjecp4az.js";import"./index-BaeC1_D6.js";import"./fillDefinitions-CEqi3W2d.js";import"./CartesianChart-BjbG9TI7.js";import"./chartDataContext-q2jXJMA5.js";import"./CategoricalChart-CkXlvuRW.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-KlD2Pyyf.js";import"./Rectangle-CPlco_AJ.js";import"./useAnimationId-BBpUTVSG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gDUi3Ura.js";import"./tooltipContext-BJ5lXRcb.js";import"./ErrorBarContext-0oa7VEq7.js";import"./activeStyles-mCuXCc5R.js";import"./SetGraphicalItem-BTGM4V8M.js";import"./getZIndexFromUnknown-Cn4oxrv_.js";import"./useEffectiveDataKey-6cy4j-u0.js";import"./Curve-CCAS9Al8.js";import"./step-C_Zkz8Kk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DEMnp3s4.js";import"./Dot-B_Rv0csU.js";import"./Symbols-DNXq5-eg.js";import"./symbol-7LdyqS3p.js";import"./useIsDotOffScreen-xytAkSUK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bg8b9w-Y.js";import"./Sector-Cav5e5CO.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
