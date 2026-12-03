import{R as e}from"./iframe-YES2Ckz3.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D5ToUURY.js";import{R as h}from"./zIndexSlice-C5d_cOtr.js";import{C as g}from"./ComposedChart-BhSd27yf.js";import{L as x}from"./Line-aqYXVGhj.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Bv6kkPpe.js";import{T as V}from"./Tooltip-BRJqYMLk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CypXyGaK.js";import"./Layer-BF9H629b.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./Label-kUxlwAH4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./types-CuouPOH9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-B1I4JYMt.js";import"./index-BgHyqKbf.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DUTGQ1iL.js";import"./RechartsWrapper-I1DhdpQj.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./getRadiusAndStrokeWidthFromDot-D7i5BLUL.js";import"./Curve-B2J3Li1S.js";import"./step-lAqUi-fr.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./dataEntryStyles-Brzb6BmP.js";import"./ActivePoints-Dmx0vxo7.js";import"./Dot-BwA6kO6q.js";import"./activeStyles-DAi2um31.js";import"./useAnimationId-3zORUpbE.js";import"./Symbols-DozNVu49.js";import"./symbol-Dtrbk_4t.js";import"./ErrorBarContext-DcUzibLm.js";import"./SetGraphicalItem-D5kETFZy.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./getUniqPayload-DNRmoPCl.js";import"./uniqBy-BKBx2lGT.js";import"./iteratee-DbNTRSMO.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DwzHTxOx.js";import"./Rectangle-B6G-BIdG.js";import"./util-Dxo8gN5i.js";import"./Sector-CDIriO2O.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
