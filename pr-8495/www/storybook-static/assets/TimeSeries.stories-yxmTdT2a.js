import{R as e}from"./iframe-DfLrRbC6.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BQWzMOrM.js";import{R as h}from"./zIndexSlice-DfzaucB6.js";import{C as g}from"./ComposedChart-DCwuKg3f.js";import{L as x}from"./Line-CauIhSBc.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BsGZqnRm.js";import{T as V}from"./Tooltip-DPECnqv0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./Label-Bpk2s3id.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-BWiGedLH.js";import"./RechartsWrapper-XJXasRbC.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./getRadiusAndStrokeWidthFromDot-9bhvLjQp.js";import"./Curve-CL6wIYOU.js";import"./step-C2F3ur13.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./dataEntryStyles-BFeqIjQc.js";import"./ActivePoints-TTVZuTbR.js";import"./Dot-CmgMFv9-.js";import"./activeStyles-BVvUOYuU.js";import"./useAnimationId-B2oCr5Qy.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./ErrorBarContext-CCkw_6EW.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./getUniqPayload-CckZmknc.js";import"./uniqBy-G6Nlzo7j.js";import"./iteratee-Bgf9h9uz.js";import"./isArguments-D_mRQkS-.js";import"./Cross-KPXCW_85.js";import"./Rectangle-aRGgLDXT.js";import"./util-Dxo8gN5i.js";import"./Sector-D4mUNyxh.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
