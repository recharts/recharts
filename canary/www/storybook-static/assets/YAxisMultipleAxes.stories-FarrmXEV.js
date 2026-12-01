import{R as t}from"./iframe-CVP-6tjf.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-w_Z4vCl8.js";import{R as l}from"./zIndexSlice-C-FtamHp.js";import{C as x}from"./ComposedChart-CNb4Zm_c.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CGf1jPdI.js";import{L as a}from"./Line-CRdoKGLe.js";import{X as c}from"./XAxis-BNE_O94A.js";import{T as g}from"./Tooltip-BmmmfTof.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./Label-Cl_sKhZn.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./axisSelectors-DkZeqBTp.js";import"./diverging-BCBcUY_9.js";import"./CartesianAxis-CAXeKkOm.js";import"./Layer-Bfe63ujy.js";import"./types-CH2cDhZe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-7d20l7gF.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C1TBKI55.js";import"./useAnimationId-D5Z6cxAZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./tooltipContext-2iqFCq7r.js";import"./ErrorBarContext-gnADMTqr.js";import"./activeStyles-GtDn1h_z.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./getZIndexFromUnknown-CpWjPcTV.js";import"./useEffectiveDataKey-CJwqBpWL.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./omit-DnureSJj.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B-RwqAcD.js";import"./Curve-Dj0WQ3UG.js";import"./step-iah7Gjjl.js";import"./path-BBMZd4YL.js";import"./ActivePoints-3GFqFu2l.js";import"./Dot-CAuVt_Em.js";import"./Symbols-CZcvKRI2.js";import"./symbol-DUsJsR-F.js";import"./getUniqPayload-BWqno8HV.js";import"./uniqBy-CeoXMDsO.js";import"./iteratee-DAQc0dwB.js";import"./Cross-CbqsgE6l.js";import"./Sector-BjuFKWtp.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
